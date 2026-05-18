import { DeckShell } from '@/components/shell/deck-shell';
import { ColdOpen } from '@/components/slides/01-cold-open';
import { Problem } from '@/components/slides/02-problem';
import { WhyNow } from '@/components/slides/03-why-now';
import { Insight } from '@/components/slides/04-insight';
import { Architecture } from '@/components/slides/05-architecture';
import { Product } from '@/components/slides/06-product';
import { Moat } from '@/components/slides/07-moat';
import { Market } from '@/components/slides/08-market';
import { BusinessModel } from '@/components/slides/09-business-model';
import { GTM } from '@/components/slides/10-gtm';
import { Team } from '@/components/slides/11-team';
import { Traction } from '@/components/slides/12-traction';
import { Financials } from '@/components/slides/13-financials';
import { Ask } from '@/components/slides/14-ask';

export default function Page() {
  return (
    <DeckShell>
      <ColdOpen />
      <Problem />
      <WhyNow />
      <Insight />
      <Architecture />
      <Product />
      <Moat />
      <Market />
      <BusinessModel />
      <GTM />
      <Team />
      <Traction />
      <Financials />
      <Ask />
    </DeckShell>
  );
}
