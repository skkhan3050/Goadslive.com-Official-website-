import React, { useState, useEffect, useRef } from 'react';

interface StatItemProps {
  prefix?: string;
  target: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sublabel: string;
  isFirst?: boolean;
  isVisible: boolean;
  duration?: number;
}

const AnimatedStat: React.FC<StatItemProps> = ({
  prefix = '',
  target,
  decimals = 0,
  suffix = '',
  label,
  sublabel,
  isFirst = false,
  isVisible,
  duration = 2000,
}) => {
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = easeOutCubic(progress);
      const value = easedProgress * target;

      setCurrentValue(value);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCurrentValue(target);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isVisible, target, duration]);

  const formattedValue = decimals > 0
    ? currentValue.toFixed(decimals)
    : Math.floor(currentValue).toLocaleString('en-IN');

  return (
    <div
      className={`flex flex-col items-center text-center ${
        !isFirst ? 'pt-6 lg:pt-0 lg:px-6' : 'lg:pr-6'
      }`}
    >
      <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-100 to-purple-300 tracking-tight font-mono">
        <span>{prefix}</span>
        <span>{formattedValue}</span>
        <span>{suffix}</span>
      </div>
      <div className="mt-2 text-sm sm:text-base font-bold text-slate-200">
        {label}
      </div>
      <div className="mt-1 text-xs text-purple-300/70 font-normal max-w-[200px]">
        {sublabel}
      </div>
    </div>
  );
};

export const Statistics: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Count once when scrolled into view
        }
      },
      {
        threshold: 0.25, // Triggers when 25% of the section is visible
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      prefix: '₹',
      target: 30,
      decimals: 0,
      suffix: 'Cr+',
      label: 'Ad Spend Managed',
      sublabel: 'Across profitable Meta & Google campaigns',
    },
    {
      prefix: '',
      target: 7500,
      decimals: 0,
      suffix: '+',
      label: 'Orders Driven Monthly',
      sublabel: 'High average order value customers',
    },
    {
      prefix: '',
      target: 9.44,
      decimals: 2,
      suffix: 'X',
      label: 'Peak Account ROAS',
      sublabel: 'Sustainable direct-to-consumer scale',
    },
    {
      prefix: '',
      target: 70,
      decimals: 0,
      suffix: '+',
      label: 'Ecommerce Brands Scaled',
      sublabel: 'In India, Australia & New Zealand',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-[#0B081E] border-y border-purple-950/70 py-12 md:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 divide-y lg:divide-y-0 lg:divide-x divide-purple-900/40">
          {stats.map((stat, idx) => (
            <AnimatedStat
              key={idx}
              isFirst={idx === 0}
              isVisible={isVisible}
              prefix={stat.prefix}
              target={stat.target}
              decimals={stat.decimals}
              suffix={stat.suffix}
              label={stat.label}
              sublabel={stat.sublabel}
              duration={2200}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
