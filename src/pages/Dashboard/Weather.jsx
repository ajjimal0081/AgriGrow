import { motion } from 'framer-motion';
import {
  Cloud,
  CloudRain,
  CloudSun,
  Sun,
  Wind,
  Droplets,
  Gauge,
  Sunrise,
  Sunset,
  Leaf,
} from 'lucide-react';
import GlassCard from '../../components/ui/GlassCard.jsx';
import GlassButton from '../../components/ui/GlassButton.jsx';
import LiquidIcon from '../../components/ui/LiquidIcon.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';

// Placeholder data — replaced by live weather API values in a later step
import { useEffect, useState } from "react";
import {
  getCurrentWeather,
  getForecast,
} from "../../service/weather";


const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Weather() {

  const [current, setCurrent] = useState(null);
const [hourly, setHourly] = useState([]);
const [daily, setDaily] = useState([]);

async function fetchWeather() {
  try {


    const data = await getCurrentWeather();

   

    console.log(data);

setCurrent({
  location: data.name,
  temperature: `${Math.round(data.main.temp)}°C`,
  condition: data.weather[0].main,
  feelsLike: `${Math.round(data.main.feels_like)}°C`,
  humidity: `${data.main.humidity}%`,
  windSpeed: `${(data.wind.speed * 3.6).toFixed(1)} km/h`,
  uvIndex: "-",
  rainChance: "--",
  sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  }),
  sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  }),
});

const forecast = await getForecast();

console.log(forecast);

// 👇 Hourly
setHourly(
  forecast.list.slice(0, 8).map((item) => ({
    time: item.dt_txt.split(" ")[1].slice(0, 5),
    temp: `${Math.round(item.main.temp)}°`,
    icon: CloudSun,
  }))
);

// 👇 Daily
const days = forecast.list.filter((_, index) => index % 8 === 0);

setDaily(
  days.map((item) => ({
    day: new Date(item.dt_txt).toLocaleDateString("en-US", {
      weekday: "long",
    }),
    icon: CloudSun,
    low: `${Math.round(item.main.temp_min)}°`,
    high: `${Math.round(item.main.temp_max)}°`,
    rain: `${item.pop * 100}%`,
  }))
);
  } catch (err) {
    console.log(err);
  }
}

  useEffect(() => {
  fetchWeather();
}, []);
if (!current) {
  return (
    <div className="flex justify-center items-center h-screen">
      Loading Weather...
    </div>
  );
}
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6"
    >
      <motion.div variants={item}>
        <SectionTitle
          eyebrow="Forecast"
          title="Weather"
          subtitle={current.location}
        />
      </motion.div>

      {/* Current weather */}
      <motion.div variants={item}>
        <GlassCard padding="lg">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <LiquidIcon icon={CloudSun} size="lg" tone="green" />
              <div>
                <p className="text-4xl font-semibold text-neutral-900">
                  {current.temperature}
                </p>
                <p className="text-sm text-neutral-500">
                  {current.condition} · Feels like {current.feelsLike}
                </p>
              </div>
            </div>
            <GlassButton variant="glass" size="sm" icon={CloudRain}>
              {current.rainChance} rain
            </GlassButton>
          </div>
        </GlassCard>
      </motion.div>

      {/* Quick stats: humidity, wind, UV, rain */}
      <motion.div
        variants={item}
        className="grid grid-cols-2 gap-4 sm:grid-cols-4"
      >
        {[
          { label: 'Humidity', value: current.humidity, icon: Droplets },
          { label: 'Wind Speed', value: current.windSpeed, icon: Wind },
          { label: 'UV Index', value: current.uvIndex, icon: Gauge },
          { label: 'Rain Chance', value: current.rainChance, icon: CloudRain },
        ].map((stat) => (
          <GlassCard key={stat.label} padding="sm" className="flex flex-col items-center gap-2 text-center">
            <LiquidIcon icon={stat.icon} size="sm" tone="white" />
            <span className="text-[11px] font-medium text-neutral-500">{stat.label}</span>
            <span className="text-sm font-semibold text-neutral-900">{stat.value}</span>
          </GlassCard>
        ))}
      </motion.div>

      {/* Sunrise & Sunset */}
      <motion.div variants={item} className="grid grid-cols-2 gap-4">
        <GlassCard padding="md" className="flex items-center gap-3">
          <LiquidIcon icon={Sunrise} size="sm" tone="green" />
          <div>
            <p className="text-[11px] font-medium text-neutral-500">Sunrise</p>
            <p className="text-sm font-semibold text-neutral-900">{current.sunrise}</p>
          </div>
        </GlassCard>
        <GlassCard padding="md" className="flex items-center gap-3">
          <LiquidIcon icon={Sunset} size="sm" tone="green" />
          <div>
            <p className="text-[11px] font-medium text-neutral-500">Sunset</p>
            <p className="text-sm font-semibold text-neutral-900">{current.sunset}</p>
          </div>
        </GlassCard>
      </motion.div>

      {/* Hourly forecast — horizontal scroll */}
      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          Hourly Forecast
        </p>
        <div className="flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {hourly.map((hour) => (
            <GlassCard
              key={hour.time}
              padding="sm"
              hoverLift={false}
              className="flex min-w-[84px] flex-col items-center gap-2 text-center"
            >
              <span className="text-[11px] font-medium text-neutral-500">{hour.time}</span>
              <LiquidIcon icon={hour.icon} size="sm" tone="white" />
              <span className="text-sm font-semibold text-neutral-900">{hour.temp}</span>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* 7-day forecast */}
      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          7-Day Forecast
        </p>
        <GlassCard padding="sm">
          <ul className="divide-y divide-white/60">
            {daily.map((d) => {
              const Icon = d.icon;
              return (
                <li
                  key={d.day}
                  className="flex items-center justify-between gap-3 px-2 py-3 sm:px-3"
                >
                  <span className="w-24 shrink-0 text-sm font-medium text-neutral-800 sm:w-32">
                    {d.day}
                  </span>
                  <Icon className="h-5 w-5 shrink-0 text-green-600" strokeWidth={2} />
                  <span className="hidden flex-1 text-center text-xs text-neutral-500 sm:block">
                    {d.rain} rain
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-sm">
                    <span className="text-neutral-400">{d.low}</span>
                    <span className="font-semibold text-neutral-900">{d.high}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </GlassCard>
      </motion.div>

      {/* Farming advice */}
      <motion.div variants={item}>
        <GlassCard padding="lg" className="flex items-start gap-4">
          <LiquidIcon icon={Leaf} size="md" tone="green" />
          <div>
            <p className="text-sm font-semibold text-neutral-900">Farming Advice</p>
            <p className="mt-1 text-sm leading-relaxed text-neutral-500">
              Rain is likely from Tuesday onward — hold off on irrigation until Thursday
              and consider delaying any pesticide spraying planned for the next 48 hours.
            </p>
          </div>
        </GlassCard>
      </motion.div>
    </motion.section>
  );
}