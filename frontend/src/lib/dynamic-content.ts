import {services as serviceTemplates} from './content';
import type {Service} from './content';
import {getPublishedIndustries, getPublishedServices} from './api';

const statusLabels = {
  active: 'Verified active', planned: 'Planned offering', concept: 'Concept / R&D',
} as const;

// Three focused service pillars keep their established URLs and page layouts.
// Content, publication state, and readiness labels come from Django.
export async function getDisplayServices(): Promise<Service[]> {
  const records = await getPublishedServices();
  const map = {kpo: 'kpo', transaction: 'transaction-processing', ai: 'agentic-ai'};
  const selected = new Map<string, typeof records[number]>();
  for (const record of records) {
    if (!selected.has(record.category)) selected.set(record.category, record);
  }
  return serviceTemplates.flatMap(template => {
    const key = (Object.keys(map) as Array<keyof typeof map>).find(
      category => map[category] === template.slug
    );
    const record = key ? selected.get(key) : undefined;
    if (!record) return [];
    return [{
      ...template,
      title: record.title,
      summary: record.summary,
      intro: record.detail || template.intro,
      status: statusLabels[record.capability_status] || 'Planned offering',
    }];
  });
}

export async function getDisplayIndustries() {
  const records = await getPublishedIndustries();
  return records.map((record, index) => ({
    name: record.name, detail: record.detail,
    abbr: (record.name.split(/\s+/).slice(0,2).map(word => word[0]).join('') || String(index+1)).toUpperCase(),
  }));
}
