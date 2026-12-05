import type { ReactNode } from 'react';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import GitHubIcon from '@mui/icons-material/GitHub';

export interface Account {
  href: string;
  Icon: ReactNode;
  detail: string;
}

export const AccountData: Account[] = [
  {
    href: 'https://twitter.com/isotis_1216',
    Icon: <TwitterIcon />,
    detail: 'Twitter',
  },
  {
    href: 'https://www.instagram.com/taishi_iso',
    Icon: <InstagramIcon />,
    detail: 'Instagram',
  },
  {
    href: 'https://github.com/iso1216',
    Icon: <GitHubIcon />,
    detail: 'Github',
  },
];
