/* eslint-disable react-refresh/only-export-components */
import { lazy, type ComponentType } from 'react';
import { stripLanguage } from './i18n';

// A lazy page that renders synchronously once preloaded, so prerendered content never blanks out
function lazyPage(load: () => Promise<ComponentType>) {
  let Loaded: ComponentType | undefined;
  const Fallback = lazy(() => load().then((component) => ({ default: component })));
  const Page = () => (Loaded ? <Loaded /> : <Fallback />);
  Page.preload = () => load().then((component) => { Loaded = component; });
  return Page;
}

export const About = lazyPage(() => import('./pages/About').then((m) => m.About));
export const ProjectDetail = lazyPage(() => import('./pages/ProjectDetail').then((m) => m.ProjectDetail));
export const Resources = lazyPage(() => import('./pages/Resources').then((m) => m.Resources));
export const Projects = lazyPage(() => import('./pages/Projects').then((m) => m.Projects));

export const preloadPage = (pathname: string) => {
  const section = stripLanguage(pathname).split('/')[1];
  const page = { about: About, project: ProjectDetail, resources: Resources, projects: Projects }[section];
  return page ? page.preload() : Promise.resolve();
};
