import { ProjectGroup, ProjectItem } from '@models/project.model';
import { PORTFOLIO_LINKS, PRIMARY_SOCIAL_LINKS, SITE_CONFIG, SOCIAL_LINKS } from './portfolio.constant';
import {
  ABOUT_CONTENT,
  CONTACT_CONTENT,
  EXPERIENCE_CONTENT,
  HOME_CONTENT,
  PROJECTS_CONTENT,
  SKILLS_CONTENT,
} from './section-content.constant';

describe('Portfolio content integrity', () => {
  it('defines valid links, production siteUrl, and a relative resume path compatible with both base hrefs', () => {
    expect(SITE_CONFIG.siteUrl).toBe('https://shubham-portfolio.nexoralab.workers.dev');
    expect(PORTFOLIO_LINKS.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(PORTFOLIO_LINKS.github).toBe('https://github.com/shubhamdsk');
    expect(PORTFOLIO_LINKS.linkedin).toBe('https://www.linkedin.com/in/shubham-deshmukh1720/');
    expect(PORTFOLIO_LINKS.resume.fileName).toBe('Shubham_Deshmukh_Resume.pdf');
    expect(PORTFOLIO_LINKS.resume.path).toBe('assets/documents/Shubham_Deshmukh_Resume.pdf');
    expect(PORTFOLIO_LINKS.resume.path.startsWith('/')).toBe(false);

    for (const url of [
      PORTFOLIO_LINKS.github,
      PORTFOLIO_LINKS.linkedin,
      PORTFOLIO_LINKS.x,
      PORTFOLIO_LINKS.nexoraStudio,
    ]) {
      expect(url).toMatch(/^https:\/\//);
    }

    expect(PRIMARY_SOCIAL_LINKS.map((l) => l.id)).toEqual(['github', 'linkedin', 'email']);
    for (const link of PRIMARY_SOCIAL_LINKS) {
      expect(link.ariaLabel.trim().length).toBeGreaterThan(0);
    }
  });

  it('defines unique social links with accessible labels', () => {
    const labels = SOCIAL_LINKS.map((link) => link.label);
    const urls = SOCIAL_LINKS.map((link) => link.url);

    expect(new Set(labels).size).toBe(SOCIAL_LINKS.length);
    expect(new Set(urls).size).toBe(SOCIAL_LINKS.length);

    for (const link of SOCIAL_LINKS) {
      expect(link.ariaLabel.trim().length).toBeGreaterThan(0);
    }
  });

  it('preserves required home hero, profile rows, stats, and tech orbit items', () => {
    expect(HOME_CONTENT.hero.title).toBe('I build web products');
    expect(HOME_CONTENT.hero.titleHighlight).toBe('from interface to database.');
    expect(HOME_CONTENT.actions.length).toBeGreaterThan(0);
    expect(HOME_CONTENT.profileRows.length).toBe(4);
    expect(HOME_CONTENT.stats.length).toBe(3);
    expect(HOME_CONTENT.techOrbit.length).toBe(12);

    for (const item of HOME_CONTENT.techOrbit) {
      expect(item.icon.startsWith('assets/tech/')).toBe(true);
      expect(item.icon.endsWith('.svg')).toBe(true);
    }
  });

  it('preserves about and experience content with a single current role', () => {
    expect(ABOUT_CONTENT.content.eyebrow).toBe('About');
    expect(ABOUT_CONTENT.highlights.length).toBe(4);

    const currentRoles = EXPERIENCE_CONTENT.items.filter((item) => item.isCurrent);
    expect(currentRoles.length).toBe(1);

    for (const item of EXPERIENCE_CONTENT.items) {
      expect(item.role.trim().length).toBeGreaterThan(0);
      expect(item.company.trim().length).toBeGreaterThan(0);
      expect(item.duration.trim().length).toBeGreaterThan(0);
      expect(item.summary.trim().length).toBeGreaterThan(0);
    }
  });

  it('preserves unique project titles, required fields, and valid external links', () => {
    const groups: readonly ProjectGroup[] = PROJECTS_CONTENT.groups;
    const allProjects: readonly ProjectItem[] = groups.flatMap((group) => group.items);
    const titles = allProjects.map((project) => project.title);

    expect(PROJECTS_CONTENT.groups.length).toBe(2);
    expect(new Set(titles).size).toBe(allProjects.length);

    for (const project of allProjects) {
      expect(project.category.trim().length).toBeGreaterThan(0);
      expect(project.description.trim().length).toBeGreaterThan(0);
      expect(project.technologies.length).toBeGreaterThan(0);

      for (const link of project.links) {
        expect(link.label.trim().length).toBeGreaterThan(0);
        expect(link.url).toMatch(/^https:\/\//);
      }
    }
  });

  it('preserves unique skill group titles and non-duplicate skills per group', () => {
    const groupTitles = SKILLS_CONTENT.groups.map((group) => group.title);
    expect(new Set(groupTitles).size).toBe(SKILLS_CONTENT.groups.length);

    for (const group of SKILLS_CONTENT.groups) {
      expect(group.skills.length).toBeGreaterThan(0);
      expect(new Set(group.skills).size).toBe(group.skills.length);
    }
  });

  it('wires contact email and unique external contact links from PORTFOLIO_LINKS', () => {
    expect(CONTACT_CONTENT.content.email).toBe(PORTFOLIO_LINKS.email);

    const labels = CONTACT_CONTENT.links.map((link) => link.label);
    expect(new Set(labels).size).toBe(CONTACT_CONTENT.links.length);

    for (const link of CONTACT_CONTENT.links) {
      expect(link.href).toMatch(/^https:\/\//);
      expect(link.ariaLabel.trim().length).toBeGreaterThan(0);
    }
  });
});
