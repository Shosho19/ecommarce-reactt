import {categories} from '@/lib/api';import {TaxonomyGrid} from '@/components/catalog';import {PageHeading} from '@/components/layout';
export default async function Page(){const items=await categories();return <div className="container page"><PageHeading title="Categories" description="Find your favorites and explore the collection."/><TaxonomyGrid items={items} kind="categories"/></div>}
