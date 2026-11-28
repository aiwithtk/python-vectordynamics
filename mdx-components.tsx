import { getMDXComponents as getBaseComponents } from '@/components/mdx';

export const getMDXComponents = (components?: Record<string, unknown>) =>
  getBaseComponents(components);

export function useMDXComponents(components?: Record<string, unknown>) {
  return getMDXComponents(components);
}
