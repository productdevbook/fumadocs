import type { ReactNode } from 'react';
import { type Framework, FrameworkProvider } from '@/framework/index';
import { Link, useRoute, useRouter } from '@hamur/adapter-react';

const framework: Framework = {
  usePathname() {
    return useRoute().path;
  },
  useParams() {
    return useRoute().params;
  },
  useRouter,
  Link({ href, ...props }) {
    return <Link href={href!} {...props} />;
  },
};

/**
 * Fumadocs adapter for Hamur with React
 */
export function HamurProvider({
  children,
  Link: CustomLink,
  Image: CustomImage,
}: {
  children: ReactNode;
  Link?: Framework['Link'];
  Image?: Framework['Image'];
}) {
  return (
    <FrameworkProvider
      {...framework}
      Link={CustomLink ?? framework.Link}
      Image={CustomImage ?? framework.Image}
    >
      {children}
    </FrameworkProvider>
  );
}
