export type Contest = {
  sortDate: string;
  year: string;
  month: string;
  event: string;
  result: string;
  resultType: 'flag' | 'vuln';
  link: string;
};

export const CONTESTS_LIST: Contest[] = [
  {
    sortDate: '2026-11-27',
    year: '2026',
    month: 'Nov 27',
    event: 'RedReaper CTF',
    result: '14 Flags Captured',
    resultType: 'flag',
    link: 'https://ctftime.org/event/3502'
  },
  {
    sortDate: '2026-10-29',
    year: '2026',
    month: 'Oct 29 – Nov 01',
    event: 'Operation Cymbal: Cold Room',
    result: '18 Flags Captured',
    resultType: 'flag',
    link: 'https://ctf.hackthebox.com/event/details/operation-cymbal-cold-room-3631'
  },
  {
    sortDate: '2026-03-09',
    year: '2026',
    month: 'Mar 9 – Mar 20',
    event: 'picoCTF 2026',
    result: '69 Flags Captured',
    resultType: 'flag',
    link: 'https://learn.cylabacademy.org/events/79'
  },
  {
    sortDate: '2026-01-23',
    year: '2026',
    month: 'Jan 23',
    event: 'SIBER PENTEST 2026',
    result: '7 Vulns Found',
    resultType: 'vuln',
    link: 'https://drive.google.com/file/d/1lZDjfzmUH5QfWhdj-R5yCDlIhBNvTjpt/view'
  },
  {
    sortDate: '2025-12-19',
    year: '2025',
    month: 'Dec 19 – Dec 22',
    event: 'University CTF 2025',
    result: '31 Flags Captured',
    resultType: 'flag',
    link: 'https://ctf.hackthebox.com/event/details/university-ctf-2025-tinsel-trouble-2993'
  },
];

export const SORTED_CONTESTS = [...CONTESTS_LIST].sort((a, b) =>
  b.sortDate.localeCompare(a.sortDate)
);
