import type { TransportData, MHData, FMData, DHData, Insight } from '../types';

// Sample city/hub names for realistic data
const cities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Chandigarh', 'Gurgaon', 'Noida', 'Indore', 'Bhopal'
];

const hubTypes = ['MH', 'DH', 'WH', 'PH'];

// Helper function to calculate impact score
const calculateImpactScore = (bufferGap: number, volume: number): number => {
  const rawImpact = bufferGap * volume;
  return Math.round(rawImpact / 150); // Scaling factor from reference code
};

// Generate Transport Data
export const generateTransportData = (): TransportData[] => {
  const data: TransportData[] = [];
  
  for (let i = 0; i < 50; i++) {
    const fromCity = cities[Math.floor(Math.random() * cities.length)];
    let toCity = cities[Math.floor(Math.random() * cities.length)];
    while (toCity === fromCity) {
      toCity = cities[Math.floor(Math.random() * cities.length)];
    }
    
    const volume = Math.floor(Math.random() * 15000) + 5000; // 5k-20k
    const p95 = Math.random() * 2 + 1; // 1-3 days (actual performance)
    const p99 = p95 + Math.random() * 1 + 0.5; // P99 is higher than P95
    
    // Config SLA has buffer (overestimated) - this is the problem to fix
    const configSla = p95 + Math.random() * 2 + 0.5; // 0.5-2.5 days buffer
    
    const bufferGap = configSla - p95; // Positive = overestimation
    const suggestedSla = p95 + 0.1; // P95 + 0.1 day safety buffer
    const impactScore = calculateImpactScore(bufferGap, volume);
    
    data.push({
      fromHub: `${fromCity}_${hubTypes[Math.floor(Math.random() * hubTypes.length)]}_${String(Math.floor(Math.random() * 5) + 1).padStart(2, '0')}`,
      toHub: `${toCity}_${hubTypes[Math.floor(Math.random() * hubTypes.length)]}_${String(Math.floor(Math.random() * 5) + 1).padStart(2, '0')}`,
      volume,
      configSla: Math.round(configSla * 10) / 10,
      p95: Math.round(p95 * 10) / 10,
      p99: Math.round(p99 * 10) / 10,
      bufferGap: Math.round(bufferGap * 10) / 10,
      suggestedSla: Math.round(suggestedSla * 10) / 10,
      impactScore,
      status: impactScore > 100 ? 'High Impact' : impactScore > 50 ? 'Medium Impact' : 'Low Impact'
    });
  }
  
  return data;
};

// Generate MH Data
export const generateMHData = (): MHData[] => {
  const data: MHData[] = [];
  const processes = ['Resortation', 'Crossdocking'];
  
  cities.slice(0, 10).forEach(city => {
    processes.forEach(process => {
      const volume = Math.floor(Math.random() * 30000) + 15000; // 15k-45k
      const p95 = Math.random() * 0.5 + 0.3; // 0.3-0.8 days
      const p99 = p95 + Math.random() * 0.3 + 0.2;
      const configSla = p95 + Math.random() * 0.8 + 0.3; // Buffer
      const bufferGap = configSla - p95;
      const suggestedSla = p95 + 0.1;
      const impactScore = calculateImpactScore(bufferGap, volume);
      
      data.push({
        hubCode: `${city}_MH_${String(Math.floor(Math.random() * 3) + 1).padStart(2, '0')}`,
        processStep: process,
        volume,
        configSla: Math.round(configSla * 10) / 10,
        p95: Math.round(p95 * 10) / 10,
        p99: Math.round(p99 * 10) / 10,
        bufferGap: Math.round(bufferGap * 10) / 10,
        suggestedSla: Math.round(suggestedSla * 10) / 10,
        impactScore,
        status: impactScore > 150 ? 'High Impact' : impactScore > 80 ? 'Medium Impact' : 'Low Impact'
      });
    });
  });
  
  return data;
};

// Generate FM (First Mile) Data
export const generateFMData = (): FMData[] => {
  const data: FMData[] = [];
  const clusters = ['Cluster_North', 'Cluster_South', 'Cluster_East', 'Cluster_West', 'Industrial_Zone', 'Commercial_Hub'];
  
  cities.forEach(city => {
    const cluster = clusters[Math.floor(Math.random() * clusters.length)];
    const volume = Math.floor(Math.random() * 12000) + 4000; // 4k-16k
    const p95 = Math.random() * 1 + 0.5; // 0.5-1.5 days
    const p99 = p95 + Math.random() * 0.5 + 0.3;
    const configSla = p95 + Math.random() * 1 + 0.5; // Buffer
    const bufferGap = configSla - p95;
    const suggestedSla = p95 + 0.1;
    const impactScore = calculateImpactScore(bufferGap, volume);
    
    data.push({
      hubCode: `${city}_PH_${String(Math.floor(Math.random() * 5) + 1).padStart(2, '0')}`,
      sellerCluster: cluster,
      volume,
      configSla: Math.round(configSla * 10) / 10,
      p95: Math.round(p95 * 10) / 10,
      p99: Math.round(p99 * 10) / 10,
      bufferGap: Math.round(bufferGap * 10) / 10,
      suggestedSla: Math.round(suggestedSla * 10) / 10,
      impactScore,
      status: impactScore > 100 ? 'High Impact' : impactScore > 50 ? 'Medium Impact' : 'Low Impact'
    });
  });
  
  return data;
};

// Generate DH Data
export const generateDHData = (): DHData[] => {
  const data: DHData[] = [];
  const timeSlots = ['Morning_Run', 'Afternoon_Slot', 'Evening_Slot', 'Night_Delivery'];
  
  cities.forEach(city => {
    const timeSlot = timeSlots[Math.floor(Math.random() * timeSlots.length)];
    const capacity = Math.floor(Math.random() * 20000) + 15000; // 15k-35k
    const currentLoad = Math.floor(capacity * (Math.random() * 0.4 + 0.6)); // 60-100% utilization
    const volume = Math.floor(currentLoad * 0.85); // Completed deliveries
    const utilization = Math.round((currentLoad / capacity) * 100);
    
    const p95 = Math.random() * 1.5 + 0.8; // 0.8-2.3 days
    const p99 = p95 + Math.random() * 0.7 + 0.4;
    const configSla = p95 + Math.random() * 1.2 + 0.4; // Buffer
    const bufferGap = configSla - p95;
    const suggestedSla = p95 + 0.1;
    const impactScore = calculateImpactScore(bufferGap, volume);
    
    let status = 'Normal';
    if (utilization > 100) status = 'Critical';
    else if (utilization > 85) status = 'Warning';
    else if (impactScore > 120) status = 'High Impact';
    else if (impactScore > 60) status = 'Medium Impact';
    else status = 'Low Impact';
    
    data.push({
      hubCode: `${city}_DH_${String(Math.floor(Math.random() * 5) + 1).padStart(2, '0')}`,
      timeSlot,
      volume,
      configSla: Math.round(configSla * 10) / 10,
      p95: Math.round(p95 * 10) / 10,
      p99: Math.round(p99 * 10) / 10,
      bufferGap: Math.round(bufferGap * 10) / 10,
      suggestedSla: Math.round(suggestedSla * 10) / 10,
      impactScore,
      capacity,
      currentLoad,
      utilizationPercentage: utilization,
      status
    });
  });
  
  return data;
};

// Generate AI Insights based on Impact Score
export const generateInsights = (
  transportData: TransportData[],
  mhData: MHData[],
  fmData: FMData[],
  dhData: DHData[]
): Insight[] => {
  const insights: Insight[] = [];
  
  // Find highest impact overestimation in transport
  const topTransport = [...transportData].sort((a, b) => b.impactScore - a.impactScore)[0];
  if (topTransport && topTransport.bufferGap > 0.5) {
    insights.push({
      id: '1',
      type: 'critical',
      category: 'overestimation',
      title: 'High-Impact Buffer Gap in Transport',
      description: `Route ${topTransport.fromHub} → ${topTransport.toHub} has ${topTransport.bufferGap}d buffer gap affecting ${topTransport.volume.toLocaleString()} shipments. Config SLA is ${topTransport.configSla}d but actual P95 is ${topTransport.p95}d.`,
      impact: 'high',
      affectedEntity: `${topTransport.fromHub} → ${topTransport.toHub}`,
      metric: 'Impact Score',
      value: topTransport.impactScore,
      recommendation: `Revise MDM config from ${topTransport.configSla}d to suggested ${topTransport.suggestedSla}d. This can improve customer promise accuracy and conversion rates.`
    });
  }
  
  // Find high-impact MH process
  const topMH = [...mhData].sort((a, b) => b.impactScore - a.impactScore)[0];
  if (topMH && topMH.bufferGap > 0.3) {
    insights.push({
      id: '2',
      type: 'warning',
      category: 'overestimation',
      title: 'Mother Hub Processing Buffer Opportunity',
      description: `${topMH.hubCode} ${topMH.processStep} process has ${topMH.bufferGap}d buffer affecting ${topMH.volume.toLocaleString()} packages. Actual P95 performance is ${topMH.p95}d vs config ${topMH.configSla}d.`,
      impact: 'high',
      affectedEntity: `${topMH.hubCode} - ${topMH.processStep}`,
      metric: 'Impact Score',
      value: topMH.impactScore,
      recommendation: `Update config to ${topMH.suggestedSla}d to reflect actual hub performance and reduce end-to-end SLA padding.`
    });
  }
  
  // Network-wide buffer opportunity
  const totalBuffer = [...transportData].reduce((sum, t) => sum + (t.bufferGap > 0 ? t.bufferGap : 0), 0);
  const avgBuffer = totalBuffer / transportData.length;
  
  if (avgBuffer > 0.5) {
    insights.push({
      id: '3',
      type: 'info',
      category: 'performance',
      title: 'Network-Wide Buffer Optimization Opportunity',
      description: `Average buffer gap across transport network is ${avgBuffer.toFixed(1)} days. Total of ${totalBuffer.toFixed(1)} days of buffer can be optimized across ${transportData.length} routes.`,
      impact: 'medium',
      affectedEntity: 'Transport Network',
      metric: 'Average Buffer',
      value: `${avgBuffer.toFixed(1)}d`,
      recommendation: 'Systematic MDM revision can improve customer experience by showing more accurate delivery promises.'
    });
  }
  
  // DH capacity issues
  const criticalDH = dhData.filter(d => d.utilizationPercentage > 100);
  if (criticalDH.length > 0) {
    const topCritical = criticalDH.sort((a, b) => b.utilizationPercentage - a.utilizationPercentage)[0];
    insights.push({
      id: '4',
      type: 'critical',
      category: 'capacity',
      title: 'Delivery Hub Capacity Breach',
      description: `${topCritical.hubCode} (${topCritical.timeSlot}) is at ${topCritical.utilizationPercentage}% capacity. Current load: ${topCritical.currentLoad.toLocaleString()} vs capacity: ${topCritical.capacity.toLocaleString()}.`,
      impact: 'high',
      affectedEntity: topCritical.hubCode,
      metric: 'Utilization',
      value: `${topCritical.utilizationPercentage}%`,
      recommendation: 'Redistribute load to nearby hubs or increase temporary capacity to maintain service quality.'
    });
  }
  
  // High-impact First Mile opportunity
  const topFM = [...fmData].sort((a, b) => b.impactScore - a.impactScore)[0];
  if (topFM && topFM.bufferGap > 0.4) {
    insights.push({
      id: '5',
      type: 'warning',
      category: 'overestimation',
      title: 'First Mile Buffer Optimization',
      description: `${topFM.hubCode} serving ${topFM.sellerCluster} has ${topFM.bufferGap}d buffer gap on ${topFM.volume.toLocaleString()} orders. P95 performance is ${topFM.p95}d vs config ${topFM.configSla}d.`,
      impact: 'medium',
      affectedEntity: `${topFM.hubCode} - ${topFM.sellerCluster}`,
      metric: 'Impact Score',
      value: topFM.impactScore,
      recommendation: `Optimize to ${topFM.suggestedSla}d to improve seller promise accuracy for faster fulfillment.`
    });
  }
  
  // Positive insight if overall accuracy is good
  const highImpactCount = [...transportData, ...mhData, ...fmData].filter(d => d.impactScore > 100).length;
  if (highImpactCount < 5) {
    insights.push({
      id: '6',
      type: 'success',
      category: 'performance',
      title: 'Strong Network Accuracy',
      description: `Only ${highImpactCount} routes/processes show high-impact buffer gaps. Most of the network is well-calibrated with actual performance.`,
      impact: 'low',
      affectedEntity: 'Network-wide',
      metric: 'High Impact Items',
      value: highImpactCount,
      recommendation: 'Focus optimization efforts on the top impact score items for maximum business benefit.'
    });
  }
  
  return insights;
};
