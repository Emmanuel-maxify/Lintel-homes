import { listings } from '../content/site.js';
import Home from './Home.jsx';
import Homes from './Homes.jsx';
import Property from './Property.jsx';
import Sell from './Sell.jsx';
import About from './About.jsx';
import BrandPage from './Brand.jsx';

export const pages = {
  home: Home,
  homes: Homes,
  sell: Sell,
  about: About,
  brand: BrandPage,
  ...Object.fromEntries(listings.map((l) => [`property:${l.id}`, () => <Property id={l.id} />])),
};
