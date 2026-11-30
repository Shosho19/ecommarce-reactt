import {brands} from '@/lib/api';import {TaxonomyGrid} from '@/components/catalog';import {PageHeading} from '@/components/layout';
export default async function Page(){const items=await brands();return <div className="container page"><PageHeading title="Brands" description="Find your favorites and explore the collection."/><TaxonomyGrid items={items} kind="brands"/></div>}
