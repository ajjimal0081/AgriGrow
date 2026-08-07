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
  ArrowRight,
} from 'lucide-react';

import GlassCard from '../../components/ui/GlassCard.jsx';
import GlassButton from '../../components/ui/GlassButton.jsx';
import LiquidIcon from '../../components/ui/LiquidIcon.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';

const farmer = {
  name: 'Ajji',
  id: 'AG-2026-001',
  phone: '+91 98765 43210',
  email: 'ajji@example.com',
  village: 'Lalpettai',
  district: 'Cuddalore',
  state: 'Tamil Nadu',
  farmSize: '3.2 Acres',
  crop: 'Paddy',
  experience: '6 Years',
};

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

export default function Profile() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6"
    >
      <motion.div variants={item}>
        <SectionTitle
          eyebrow="Farmer Profile"
          title={`Hello, ${farmer.name}`}
          subtitle="Manage your farm and account"
        />
      </motion.div>

      {/* Profile Card */}

      <motion.div variants={item}>
        <GlassCard
          padding="lg"
          className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex items-center gap-5">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-emerald-600 text-white shadow-lg">
              <User className="h-10 w-10" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-semibold text-neutral-900">
                  {farmer.name}
                </h2>

                <BadgeCheck className="h-5 w-5 text-green-600" />
              </div>

              <p className="mt-1 text-sm text-neutral-500">
                Farmer ID : {farmer.id}
              </p>

              <div className="mt-3 flex items-center gap-2 text-sm text-neutral-500">
                <MapPin className="h-4 w-4" />
                {farmer.village}, {farmer.district}
              </div>
            </div>
          </div>

          <GlassButton
            variant="primary"
            size="md"
            icon={Pencil}
          >
            Edit Profile
          </GlassButton>
        </GlassCard>
      </motion.div>

      {/* Farmer Details */}

      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          Farmer Information
        </p>

        <div className="grid gap-4 md:grid-cols-2">

          <GlassCard padding="md">
            <div className="flex items-center gap-3">
              <LiquidIcon icon={Phone} size="sm" tone="green" />

              <div>
                <p className="text-xs text-neutral-500">
                  Phone Number
                </p>

                <p className="font-medium text-neutral-900">
                  {farmer.phone}
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard padding="md">
            <div className="flex items-center gap-3">
              <LiquidIcon icon={Mail} size="sm" tone="green" />

              <div>
                <p className="text-xs text-neutral-500">
                  Email
                </p>

                <p className="font-medium text-neutral-900">
                  {farmer.email}
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard padding="md">
            <div className="flex items-center gap-3">
              <LiquidIcon icon={Sprout} size="sm" tone="green" />

              <div>
                <p className="text-xs text-neutral-500">
                  Main Crop
                </p>

                <p className="font-medium text-neutral-900">
                  {farmer.crop}
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard padding="md">
            <div className="flex items-center gap-3">
              <LiquidIcon icon={Wheat} size="sm" tone="green" />

              <div>
                <p className="text-xs text-neutral-500">
                  Farm Size
                </p>

                <p className="font-medium text-neutral-900">
                  {farmer.farmSize}
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard padding="md">
            <div className="flex items-center gap-3">
              <LiquidIcon icon={Calendar} size="sm" tone="green" />

              <div>
                <p className="text-xs text-neutral-500">
                  Experience
                </p>

                <p className="font-medium text-neutral-900">
                  {farmer.experience}
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard padding="md">
            <div className="flex items-center gap-3">
              <LiquidIcon icon={MapPin} size="sm" tone="green" />

              <div>
                <p className="text-xs text-neutral-500">
                  State
                </p>

                <p className="font-medium text-neutral-900">
                  {farmer.state}
                </p>
              </div>
            </div>
          </GlassCard>

        </div>
      </motion.div>
            {/* Farm Statistics */}

      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          Farm Statistics
        </p>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            {
              title: 'Total Scans',
              value: '148',
              icon: Sprout,
            },
            {
              title: 'Healthy Crops',
              value: '92%',
              icon: Wheat,
            },
            {
              title: 'Diseases Found',
              value: '12',
              icon: User,
            },
            {
              title: 'Saved Reports',
              value: '36',
              icon: Calendar,
            },
          ].map((stat) => (
            <GlassCard
              key={stat.title}
              padding="md"
              className="flex flex-col items-center gap-3 text-center"
            >
              <LiquidIcon
                icon={stat.icon}
                size="sm"
                tone="green"
              />

              <h3 className="text-2xl font-bold text-neutral-900">
                {stat.value}
              </h3>

              <p className="text-xs text-neutral-500">
                {stat.title}
              </p>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* My Crops */}

      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          My Crops
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              crop: 'Paddy',
              area: '1.8 Acres',
              status: 'Healthy',
            },
            {
              crop: 'Tomato',
              area: '0.6 Acres',
              status: 'Monitoring',
            },
            {
              crop: 'Banana',
              area: '0.5 Acres',
              status: 'Healthy',
            },
            {
              crop: 'Chili',
              area: '0.3 Acres',
              status: 'Healthy',
            },
          ].map((crop) => (
            <GlassCard
              key={crop.crop}
              padding="md"
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <LiquidIcon
                  icon={Sprout}
                  size="sm"
                  tone="green"
                />

                <div>
                  <p className="font-semibold text-neutral-900">
                    {crop.crop}
                  </p>

                  <p className="text-xs text-neutral-500">
                    {crop.area}
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                {crop.status}
              </span>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}

      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          Recent Activity
        </p>

        <GlassCard padding="lg">
          <div className="space-y-5">

            {[
              'Tomato crop scanned successfully',
              'Weather checked for today',
              'Market prices updated',
              'AI recommendation viewed',
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-4"
              >
                <LiquidIcon
                  icon={Sprout}
                  size="sm"
                  tone="green"
                />

                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">
                    {activity}
                  </p>

                  <p className="text-xs text-neutral-400">
                    Today
                  </p>
                </div>
              </div>
            ))}

          </div>
        </GlassCard>
      </motion.div>
            {/* AI Farm Assistant */}

      <motion.div variants={item}>
        <GlassCard
          padding="lg"
          className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex items-start gap-4">
            <LiquidIcon
              icon={Sprout}
              size="md"
              tone="green"
            />

            <div>
              <p className="text-sm font-semibold text-neutral-900">
                AI Farm Assistant
              </p>

              <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                Your crops are performing well. Rain is expected tomorrow,
                so irrigation can be delayed to save water.
              </p>
            </div>
          </div>

          <GlassButton
            variant="primary"
            size="md"
          >
            Ask AI
          </GlassButton>
        </GlassCard>
      </motion.div>

      {/* Quick Actions */}

      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          Quick Actions
        </p>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            "Edit Profile",
            "My Farm",
            "Scan History",
            "Reports",
          ].map((action) => (
            <GlassButton
              key={action}
              variant="glass"
              size="lg"
              className="justify-center"
            >
              {action}
            </GlassButton>
          ))}
        </div>
      </motion.div>

      {/* Settings */}

      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          Settings
        </p>

        <GlassCard padding="lg">
          <div className="divide-y divide-white/50">

            {[
              "Notifications",
              "Language",
              "Location",
              "Privacy",
              "Help & Support",
              "About App",
            ].map((setting) => (
              <div
                key={setting}
                className="flex items-center justify-between py-4"
              >
                <span className="font-medium text-neutral-900">
                  {setting}
                </span>

                <ArrowRight className="h-5 w-5 text-neutral-400" />
              </div>
            ))}

          </div>
        </GlassCard>
      </motion.div>

      {/* Achievements */}

      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          Achievements
        </p>

        <div className="grid gap-4 md:grid-cols-3">

          <GlassCard
            padding="lg"
            className="text-center"
          >
            <h2 className="text-3xl">🏆</h2>

            <p className="mt-3 font-semibold text-neutral-900">
              Smart Farmer
            </p>

            <p className="mt-1 text-xs text-neutral-500">
              Completed 100+ AI Scans
            </p>
          </GlassCard>

          <GlassCard
            padding="lg"
            className="text-center"
          >
            <h2 className="text-3xl">🌱</h2>

            <p className="mt-3 font-semibold text-neutral-900">
              Healthy Farm
            </p>

            <p className="mt-1 text-xs text-neutral-500">
              90% Healthy Crops
            </p>
          </GlassCard>

          <GlassCard
            padding="lg"
            className="text-center"
          >
            <h2 className="text-3xl">💧</h2>

            <p className="mt-3 font-semibold text-neutral-900">
              Water Saver
            </p>

            <p className="mt-1 text-xs text-neutral-500">
              Optimized Irrigation
            </p>
          </GlassCard>

        </div>
      </motion.div>

      {/* Logout */}

      <motion.div variants={item}>
        <GlassButton
          variant="primary"
          size="lg"
          className="w-full bg-red-500 hover:bg-red-600"
        >
          Logout
        </GlassButton>
      </motion.div>

    </motion.section>
  );
}
