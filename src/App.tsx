/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import GiftScreen from './components/GiftScreen';
import CountdownScreen from './components/CountdownScreen';
import NameRevealScreen from './components/NameRevealScreen';
import CardScreen from './components/CardScreen';

type AppStep = 'gift' | 'countdown' | 'name_reveal' | 'card';

export default function App() {
  const [step, setStep] = useState<AppStep>('gift');

  const handleOpenComplete = () => {
    setStep('countdown');
  };

  const handleCountdownComplete = () => {
    setStep('name_reveal');
  };

  const handleNameRevealComplete = () => {
    setStep('card');
  };

  const handleRestart = () => {
    setStep('gift');
  };

  return (
    <div className="w-full min-h-screen bg-[#fafafa]">
      {step === 'gift' && <GiftScreen onOpenComplete={handleOpenComplete} />}
      {step === 'countdown' && <CountdownScreen onCountdownComplete={handleCountdownComplete} />}
      {step === 'name_reveal' && <NameRevealScreen onNameRevealComplete={handleNameRevealComplete} />}
      {step === 'card' && <CardScreen onRestart={handleRestart} />}
    </div>
  );
}

