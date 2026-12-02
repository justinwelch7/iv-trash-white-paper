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
        {type: 'link', label: '1. Isla Vista: A Community Struggling with Trash', href: `${PAPER}#introduction`},
    {type: 'link', label: '2. Why Trash Overflows in Isla Vista', href: `${PAPER}#problem`},
    {type: 'link', label: '2.1 - Three Problems Behind the Litter', href: `${PAPER}#problem-overview`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '2.2 - When Waste Spikes: Move-Out and Party Weekends', href: `${PAPER}#peak`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '2.3 - Too Few Bins, in the Wrong Places', href: `${PAPER}#receptacles`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '3. The View from Isla Vista Residents', href: `${PAPER}#survey`},
    {type: 'link', label: '3.1 - Residents See Trash as a Serious Problem', href: `${PAPER}#seriousness`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '3.2 - Bins Fill Faster Than They Are Emptied', href: `${PAPER}#bins`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '3.3 - Litter Peaks at Parties and in Residential Areas', href: `${PAPER}#littering-patterns`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '4. Four Steps Toward a Cleaner Isla Vista', href: `${PAPER}#solutions`},
    {type: 'link', label: '4.1 - Shrinking Trash Before It Hits the Bin', href: `${PAPER}#disposal`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '4.2 - Teaching Residents to Compact Waste', href: `${PAPER}#waste-disposal`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '4.3 - Planning Ahead for Peak Periods', href: `${PAPER}#preparing-peak`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '4.4 - Coordinated Management and Better-Placed Bins', href: `${PAPER}#collaborative-effort`, className: 'sidebar-contents-sub'},
    {type: 'link', label: '5. Next Steps for a Cleaner Isla Vista', href: `${PAPER}#conclusion`},
    {type: 'link',label: 'References', href: `${PAPER}#references`, className: 'sidebar-contents-minor',},
  ],
};

export default sidebars;
