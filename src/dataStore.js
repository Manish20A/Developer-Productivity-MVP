import dimDevelopers from './data/Dim_Developers.json';
import factJiraIssues from './data/Fact_Jira_Issues.json';
import factPullRequests from './data/Fact_Pull_Requests.json';
import factCiDeployments from './data/Fact_CI_Deployments.json';
import factBugReports from './data/Fact_Bug_Reports.json';

export const getDevelopers = () => dimDevelopers;

export const getDeveloperMetrics = (developerId, month) => {
    // 1. Lead Time for Changes
    const deps = factCiDeployments.filter(d => 
        d.developer_id === developerId && 
        d.month_deployed === month && 
        d.status === 'success' && 
        d.environment === 'prod'
    );
    const avgLeadTime = deps.length > 0 
        ? deps.reduce((sum, d) => sum + d.lead_time_days, 0) / deps.length 
        : 0;

    // 2. Cycle Time
    const issues = factJiraIssues.filter(i => 
        i.developer_id === developerId && 
        i.month_done === month && 
        i.status === 'Done'
    );
    const avgCycleTime = issues.length > 0
        ? issues.reduce((sum, i) => sum + i.cycle_time_days, 0) / issues.length
        : 0;

    // 3. Bug Rate
    const bugs = factBugReports.filter(b => 
        b.developer_id === developerId && 
        b.month_found === month
    );
    const bugRate = issues.length > 0 ? (bugs.length / issues.length) : 0;

    // 4. Deployment Frequency
    const deploymentFreq = deps.length;

    // 5. PR Throughput
    const prs = factPullRequests.filter(p => 
        p.developer_id === developerId && 
        p.month_merged === month && 
        p.status === 'merged'
    );
    const prThroughput = prs.length;

    return {
        avgLeadTime,
        avgCycleTime,
        bugRate,
        deploymentFreq,
        prThroughput,
        bugsCount: bugs.length,
        issuesCount: issues.length
    };
};

export const getAvailableMonths = () => {
    const months = new Set([
        ...factJiraIssues.map(i => i.month_done),
        ...factPullRequests.map(p => p.month_merged),
        ...factCiDeployments.map(d => d.month_deployed),
        ...factBugReports.map(b => b.month_found)
    ]);
    return Array.from(months).filter(Boolean).sort();
};

export const interpretMetrics = (metrics) => {
    // Basic interpretation logic
    let story = "";
    let nextSteps = [];

    if (metrics.deploymentFreq === 0 && metrics.prThroughput > 0) {
        story = "You are merging code, but it isn't making it to production quickly.";
        nextSteps.push("Check if CI pipelines are blocked or if releases are batched unnecessarily.");
    } else if (metrics.avgLeadTime > 5) {
        story = "Changes take a long time to go from PR to production.";
        nextSteps.push("Look for bottlenecks in the review process or QA handoffs.");
    } else if (metrics.avgCycleTime > 5) {
        story = "Tasks are staying 'In Progress' for an extended period.";
        nextSteps.push("Break down large Jira issues into smaller, more manageable tasks.");
    } else if (metrics.bugRate > 0.2) {
        story = "A significant portion of your recent work resulted in escaped bugs.";
        nextSteps.push("Increase test coverage and consider adding automated regression tests.");
    } else if (metrics.issuesCount === 0 && metrics.deploymentFreq === 0) {
        story = "No recorded activity for this period.";
        nextSteps.push("Ensure work is being tracked and statuses updated properly.");
    } else {
        story = "Your development flow looks healthy and productive. Code is moving smoothly from start to finish.";
        nextSteps.push("Keep up the good work and share your best practices with the team.");
    }
    
    if (metrics.deploymentFreq > 3 && metrics.bugRate <= 0.1) {
         story += " Excellent deployment frequency with high quality!";
    }

    return { story, nextSteps };
};

export const getManagerMetrics = (month) => {
    const managers = {};
    
    dimDevelopers.forEach(dev => {
        if (!managers[dev.manager_id]) {
            managers[dev.manager_id] = {
                manager_id: dev.manager_id,
                manager_name: dev.manager_name,
                team_size: 0,
                lead_times: [],
                cycle_times: [],
                bug_rates: []
            };
        }
        
        const metrics = getDeveloperMetrics(dev.developer_id, month);
        
        // Count active developers in the team for this month
        if (metrics.issuesCount > 0 || metrics.deploymentFreq > 0 || metrics.prThroughput > 0) {
            managers[dev.manager_id].team_size += 1;
            if (metrics.avgLeadTime > 0) managers[dev.manager_id].lead_times.push(metrics.avgLeadTime);
            if (metrics.avgCycleTime > 0) managers[dev.manager_id].cycle_times.push(metrics.avgCycleTime);
            managers[dev.manager_id].bug_rates.push(metrics.bugRate);
        }
    });

    return Object.values(managers).map(mgr => {
        const avg_lead_time_days = mgr.lead_times.length > 0 ? mgr.lead_times.reduce((a, b) => a + b, 0) / mgr.lead_times.length : 0;
        const avg_cycle_time_days = mgr.cycle_times.length > 0 ? mgr.cycle_times.reduce((a, b) => a + b, 0) / mgr.cycle_times.length : 0;
        const avg_bug_rate_pct = mgr.bug_rates.length > 0 ? mgr.bug_rates.reduce((a, b) => a + b, 0) / mgr.bug_rates.length : 0;
        
        let signal = "Healthy flow";
        if (avg_lead_time_days > 4 || avg_cycle_time_days > 5 || avg_bug_rate_pct > 0.15) {
            signal = "Watch bottlenecks";
        }
        
        return {
            manager_id: mgr.manager_id,
            manager_name: mgr.manager_name,
            month: month,
            team_size: mgr.team_size,
            avg_lead_time_days,
            avg_cycle_time_days,
            avg_bug_rate_pct,
            signal
        };
    });
};
