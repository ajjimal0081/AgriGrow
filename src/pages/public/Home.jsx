import { motion } from 'framer-motion';
import {
  Sun,
  Droplets,
  CloudRain,
  ScanLine,
  Sprout,
  TrendingUp,
  Bot,
} from 'lucide-react';
import GlassCard from '../../components/ui/GlassCard.jsx';
import GlassButton from '../../components/ui/GlassButton.jsx';
import LiquidIcon from '../../components/ui/LiquidIcon.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';
import { useNavigate } from 'react-router-dom';
import { getCurrentWeather } from "../../service/weather";
import { useEffect, useState } from "react";


// Placeholder data — replaced by live API values in a later step


const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Home() {
  const navigate = useNavigate();
  const [currentWeather, setCurrentWeather] = useState({
  temperature: "--",
  humidity: "--",
  rainChance: "--",
});
  useEffect(() => {
  async function loadWeather() {
    try {
      const data = await getCurrentWeather();

      setCurrentWeather({
  temperature: `${Math.round(data.main.temp)}°C`,
  humidity: `${data.main.humidity}%`,
  rainChance: `${data.clouds.all}%`,
});
    } catch (err) {
      console.log(err);
    }
  }

  loadWeather();
}, []);
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6"
    >
      {/* Greeting */}
      <motion.div variants={item}>
        <SectionTitle
          eyebrow="AgriGrow"
          title="Good Morning, Ajji"
          subtitle="Here's your farm overview for today."
        />
      </motion.div>

      {/* Weather summary + floating Scan Crop button */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-start">
        {/* Weather card */}
        <motion.div variants={item} className="md:col-span-2">
          <GlassCard
            padding="lg"
            onClick={() => navigate('/weather')}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
                  Today's Weather
                </p>
                <p className="mt-1 text-2xl font-semibold text-neutral-900">
                  {currentWeather?.temperature}
                </p>
              </div>
              <LiquidIcon icon={Sun} size="lg" tone="green" />
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="flex flex-col items-center gap-2 rounded-2xl bg-white/50 py-4">
                <LiquidIcon icon={Sun} size="sm" tone="white" />
                <span className="text-[11px] font-medium text-neutral-500">Temp</span>
                <span className="text-sm font-semibold text-neutral-900">
                  {currentWeather?.temperature}
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 rounded-2xl bg-white/50 py-4">
                <LiquidIcon icon={Droplets} size="sm" tone="white" />
                <span className="text-[11px] font-medium text-neutral-500">Humidity</span>
                <span className="text-sm font-semibold text-neutral-900">
                  {currentWeather?.humidity}
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 rounded-2xl bg-white/50 py-4">
                <LiquidIcon icon={CloudRain} size="sm" tone="white" />
                <span className="text-[11px] font-medium text-neutral-500">Rain</span>
                <span className="text-sm font-semibold text-neutral-900">
                  {currentWeather?.rainChance}
                </span>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Floating Scan Crop action */}
        <motion.div variants={item} className="flex md:h-full">
          <GlassCard
            padding="lg"
            className="flex w-full flex-col items-center justify-center gap-4 text-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <LiquidIcon icon={Sprout} size="lg" tone="green" />
            </motion.div>
            <div>
              <p className="text-sm font-semibold text-neutral-900">Check your crop</p>
              <p className="mt-1 text-xs text-neutral-500">
                Scan a leaf to detect issues instantly
              </p>
            </div>
            <GlassButton
              variant="primary"
              size="lg"
              icon={ScanLine}
              className="w-full"
              onClick={() => navigate('/scan')}
            >
              Scan Crop
            </GlassButton>
          </GlassCard>
        </motion.div>

<motion.div variants={item}>
  <GlassCard
    padding="lg"
    onClick={() => navigate('/ai')}
    className="flex items-center justify-between"
  >
    <div className="flex items-center gap-4">
      <LiquidIcon
        icon={Bot}
        size="md"
        tone="green"
      />

      <div>
        <p className="text-lg font-semibold text-neutral-900">
          XFarm AI
        </p>

        <p className="text-sm text-neutral-500">
          Ask AI about crops, diseases, weather & farming.
        </p>
      </div>
    </div>

    <GlassButton variant="primary">
      Open AI
    </GlassButton>
  </GlassCard>
</motion.div>

</div>

</motion.section>
  );
}