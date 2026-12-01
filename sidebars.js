// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const PAPER = '/paper/iv-trash';

/**
 * Manually built so the left rail doubles as the paper's own table of
 * contents (a "default template" left sidebar), instead of a doc-nav
 * sidebar on the left plus a separate on-page TOC on the right.
 *
 * Each link's #anchor must match the {#anchor} at the end of a heading
 * in whitepaper.md. If you rename a heading's anchor, change it here too.
 */

const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'iv-trash',
      label: 'Keep IV Clean',
      className: 'sidebar-paper-title',
    },
    {
      type: 'html',
      value: '<div class="sidebar-contents-label">Contents</div>',
      defaultStyle: true,
    },
    {type: 'link', label: '1. Introduction', href: `${PAPER}#introduction`},
    {type: 'link', label: '2. Problem', href: `${PAPER}#problem`},
    {type: 'link', label: '2.1 - Problem Overview', href: `${PAPER}#problem-overview`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '2.2 - Peak Period Waste', href: `${PAPER}#peak`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '2.3 - Management and Location of Trash Receptacles', href: `${PAPER}#receptacles`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '3. Survey', href: `${PAPER}#survey`},
    {type: 'link', label: '3.1 - Residents See Trash as a Serious Problem', href: `${PAPER}#seriousness`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '3.2 - Bins Fill Faster Than They Are Emptied', href: `${PAPER}#bins`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '3.3 - Litter Peaks at Parties and in Residential Areas', href: `${PAPER}#littering-patterns`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '4. Solutions', href: `${PAPER}#solutions`},
    {type: 'link', label: '4.1 - Methods of Disposal', href: `${PAPER}#disposal`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '4.2 - Waste Disposal', href: `${PAPER}#waste-disposal`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '4.3 - Preparing for Peak-Period Waste', href: `${PAPER}#preparing-peak`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '4.4 - A Collaborative Effort', href: `${PAPER}#collaborative-effort`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '5. Conclusion', href: `${PAPER}#conclusion`},
    {type: 'link',label: 'References', href: `${PAPER}#references`, className: 'sidebar-contents-minor',},
  ],
};

export default sidebars;
