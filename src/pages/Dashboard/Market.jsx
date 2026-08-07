import { motion } from 'framer-motion';
import {
  User,
  MapPin,
  Phone,
  Mail,
  Sprout,
  Wheat,
  Calendar,
  BadgeCheck,
  Pencil,
  Search,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Leaf,
  Store,
  Clock,
} from 'lucide-react';

import GlassCard from '../../components/ui/GlassCard.jsx';
import GlassButton from '../../components/ui/GlassButton.jsx';
import LiquidIcon from '../../components/ui/LiquidIcon.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';

const searchPlaceholder = 'Search crops...';

const topPrices = [
  {
    id: 1,
    crop: 'Tomato',
    price: '₹42/kg',
    market: 'Trichy Market',
    trend: 'up',
    change: '+4%',
  },
  {
    id: 2,
    crop: 'Rice',
    price: '₹31/kg',
    market: 'Thanjavur',
    trend: 'down',
    change: '-2%',
  },
  {
    id: 3,
    crop: 'Onion',
    price: '₹37/kg',
    market: 'Madurai',
    trend: 'up',
    change: '+6%',
  },
  {
    id: 4,
    crop: 'Chili',
    price: '₹112/kg',
    market: 'Salem',
    trend: 'up',
    change: '+8%',
  },
];

const trending = [
  'Tomato',
  'Banana',
  'Rice',
  'Onion',
  'Cotton',
  'Groundnut',
];

const nearbyMarkets = [
  {
    id: 1,
    name: 'Trichy Uzhavar Sandhai',
    distance: '3.4 km',
    status: 'Open',
  },
  {
    id: 2,
    name: 'Samayapuram Market',
    distance: '8.2 km',
    status: 'Open',
  },
  {
    id: 3,
    name: 'Thuvakudi Market',
    distance: '12 km',
    status: 'Closed',
  },
];

const recentUpdates = [
  {
    id: 1,
    crop: 'Tomato',
    update: 'Price increased by ₹2/kg',
    time: '20 min ago',
  },
  {
    id: 2,
    crop: 'Rice',
    update: 'Demand increased',
    time: '1 hour ago',
  },
  {
    id: 3,
    crop: 'Onion',
    update: 'New arrivals reported',
    time: 'Today',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

export default function Market() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6"
    >
      <motion.div variants={item}>
        <SectionTitle
          eyebrow="Marketplace"
          title="Market Prices"
          subtitle="Live crop prices and AI selling insights."
        />
      </motion.div>

      {/* Search */}

      <motion.div variants={item}>
        <GlassCard padding="md">
          <div className="flex items-center gap-3 rounded-2xl bg-white/50 px-4 py-3">
            <Search className="h-5 w-5 text-neutral-400" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
            />
          </div>
        </GlassCard>
      </motion.div>

      {/* Today's Prices */}

      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          Today's Top Prices
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          {topPrices.map((crop) => (
            <GlassCard
              key={crop.id}
              padding="lg"
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <LiquidIcon
                  icon={Wheat}
                  size="md"
                  tone="green"
                />

                <div>
                  <p className="font-semibold text-neutral-900">
                    {crop.crop}
                  </p>

                  <p className="text-xs text-neutral-500">
                    {crop.market}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-semibold text-neutral-900">
                  {crop.price}
                </p>

                <div
                  className={`mt-1 flex items-center justify-end gap-1 text-xs ${
                    crop.trend === 'up'
                      ? 'text-green-600'
                      : 'text-red-500'
                  }`}
                >
                  {crop.trend === 'up' ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}

                  {crop.change}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>
            {/* AI Recommendation */}

      <motion.div variants={item}>
        <GlassCard
          padding="lg"
          className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex items-start gap-4">
            <LiquidIcon icon={Sprout} size="md" tone="green" />

            <div>
              <p className="text-sm font-semibold text-neutral-900">
                AI Recommendation
              </p>

              <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                Tomato prices are expected to increase over the next 2 days.
                Waiting before selling may help maximize your profit.
              </p>
            </div>
          </div>

          <GlassButton
            variant="primary"
            size="md"
            icon={ArrowRight}
          >
            View Details
          </GlassButton>
        </GlassCard>
      </motion.div>

      {/* Trending Crops */}

      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          Trending Crops
        </p>

        <div className="flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {trending.map((crop) => (
            <GlassCard
              key={crop}
              padding="md"
              hoverLift={false}
              className="min-w-[140px] text-center"
            >
              <div className="flex flex-col items-center gap-3">
                <LiquidIcon
                  icon={Leaf}
                  size="sm"
                  tone="green"
                />

                <p className="font-medium text-neutral-900">
                  {crop}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* Nearby Markets */}

      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          Nearby Markets
        </p>

        <div className="grid gap-4 md:grid-cols-3">
          {nearbyMarkets.map((market) => (
            <GlassCard
              key={market.id}
              padding="md"
            >
              <div className="flex items-center justify-between">
                <LiquidIcon
                  icon={Store}
                  size="sm"
                  tone="green"
                />

                <span
                  className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                    market.status === 'Open'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-600'
                  }`}
                >
                  {market.status}
                </span>
              </div>

              <p className="mt-4 font-semibold text-neutral-900">
                {market.name}
              </p>

              <div className="mt-2 flex items-center gap-2 text-sm text-neutral-500">
                <MapPin className="h-4 w-4" />
                {market.distance}
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* Recent Updates */}

      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          Recent Price Updates
        </p>

        <GlassCard padding="lg">
          <div className="space-y-5">
            {recentUpdates.map((update) => (
              <div
                key={update.id}
                className="flex items-start gap-4"
              >
                <LiquidIcon
                  icon={Clock}
                  size="sm"
                  tone="white"
                />

                <div className="flex-1">
                  <p className="font-medium text-neutral-900">
                    {update.crop}
                  </p>

                  <p className="text-sm text-neutral-500">
                    {update.update}
                  </p>
                </div>

                <span className="text-xs text-neutral-400">
                  {update.time}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </motion.section>
  );
}
