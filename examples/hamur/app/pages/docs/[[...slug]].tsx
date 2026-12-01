import { useData, useSeoMeta } from '@hamur/adapter-react';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { useFumadocsLoader } from 'fumadocs-core/source/client';
import { use } from 'react';
import { docs } from '~/lib/source';
import { baseOptions } from '~/lib/layout.shared';
import { useMDXComponents } from '~/components/mdx';
import type { Route } from './+types/[[...slug]]';

function Content({ path }: { path: string }) {
  const page = docs.getPage(path);
  if (!page) throw new Error(`unknown page: ${path}`);

  const { toc } = use(page.load());
  const Mdx = page.body;
  useSeoMeta({ title: page.title, description: page.description });

  return (
    <DocsPage toc={toc}>
      <DocsTitle>{page.title}</DocsTitle>
      <DocsDescription>{page.description}</DocsDescription>
      <DocsBody>
        <Mdx components={useMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export default function Page() {
  const { path, pageTree } = useFumadocsLoader(useData<Route.Name>());

  return (
    <DocsLayout {...baseOptions()} tree={pageTree}>
      <Content path={path} />
    </DocsLayout>
  );
}
