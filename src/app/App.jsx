import { useState } from 'react';
import { AppShell } from '../components/AppShell.jsx';
import { FlavorPicker } from '../components/FlavorPicker.jsx';
import { attrs, classes, history, messages, samples } from '../data/mockData.js';
import { ArchiveScreen } from '../screens/ArchiveScreen.jsx';
import { ChatScreen } from '../screens/ChatScreen.jsx';
import { ClassesScreen } from '../screens/ClassesScreen.jsx';
import { EvaluationScreen } from '../screens/EvaluationScreen.jsx';
import { ResultsScreen } from '../screens/ResultsScreen.jsx';
import { SamplesScreen } from '../screens/SamplesScreen.jsx';
import { SessionScreen } from '../screens/SessionScreen.jsx';
import { SetupScreen } from '../screens/SetupScreen.jsx';
import { ThreadScreen } from '../screens/ThreadScreen.jsx';
import './app.css';

const initialScores = {
  fragrance: 8,
  flavor: 8.25,
  aftertaste: 7.75,
  acidity: 8,
  body: 7.5,
  balance: 7.25,
  overall: 8.25,
};

export default function App() {
  const [screen, setScreen] = useState('classes');
  const [activeSample, setActiveSample] = useState('C');
  const [scores, setScores] = useState(initialScores);
  const [qualities, setQualities] = useState({ acidity: 'Bright', body: 'Round' });
  const [selectedFlavors, setSelectedFlavors] = useState([
    { name: 'Black Cherry', intensity: 2 },
    { name: 'Dark Chocolate', intensity: 3 },
    { name: 'Bergamot', intensity: 1 },
  ]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [picker, setPicker] = useState({ search: '', category: null, subcategory: null });

  const total = (Object.values(scores).reduce((sum, value) => sum + value, 0) + 36).toFixed(2);
  const scoreColor = (score) => !score ? 'var(--text-3)' : score >= 85 ? 'var(--olive)' : score >= 80 ? 'var(--amber)' : 'rgba(200,80,70,0.9)';

  function navigate(next) {
    setScreen(next);
  }

  function setScore(id, value) {
    setScores((current) => ({ ...current, [id]: value }));
  }

  function setQuality(attrId, quality) {
    setQualities((current) => ({ ...current, [attrId === 'acidity' ? 'acidity' : 'body']: quality }));
  }

  function toggleFlavor(name) {
    setSelectedFlavors((current) => current.some((flavor) => flavor.name === name)
      ? current.filter((flavor) => flavor.name !== name)
      : [...current, { name, intensity: 2 }]);
  }

  function setFlavorIntensity(name, intensity) {
    setSelectedFlavors((current) => current.map((flavor) => flavor.name === name ? { ...flavor, intensity } : flavor));
  }

  function removeFlavor(name) {
    setSelectedFlavors((current) => current.filter((flavor) => flavor.name !== name));
  }

  const screens = {
    classes: <ClassesScreen classes={classes} scoreColor={scoreColor} onNavigate={navigate} />,
    session: <SessionScreen samples={samples} scoreColor={scoreColor} setActiveSample={setActiveSample} onNavigate={navigate} />,
    setup: <SetupScreen onNavigate={navigate} />,
    samples: <SamplesScreen samples={samples} scoreColor={scoreColor} setActiveSample={setActiveSample} onNavigate={navigate} />,
    evaluation: <EvaluationScreen activeSample={activeSample} attrs={attrs} scores={scores} selectedFlavors={selectedFlavors} qualities={qualities} total={total} scoreColor={scoreColor} onScore={setScore} onQuality={setQuality} onRemoveFlavor={removeFlavor} onOpenFlavorPicker={() => setPickerOpen(true)} onNavigate={navigate} />,
    chat: <ChatScreen messages={messages} onNavigate={navigate} />,
    thread: <ThreadScreen />,
    results: <ResultsScreen scoreColor={scoreColor} />,
    archive: <ArchiveScreen history={history} scoreColor={scoreColor} />,
  };

  return (
    <AppShell
      screen={screen}
      activeSample={activeSample}
      onNavigate={navigate}
      overlay={pickerOpen && (
        <FlavorPicker
          state={picker}
          selectedFlavors={selectedFlavors}
          onClose={() => {
            setPickerOpen(false);
            setPicker({ search: '', category: null, subcategory: null });
          }}
          onSearch={(search) => setPicker({ search, category: null, subcategory: null })}
          onCategory={(category) => setPicker({ search: '', category, subcategory: null })}
          onSubcategory={(subcategory) => setPicker((current) => ({ ...current, subcategory }))}
          onToggleFlavor={toggleFlavor}
          onSetIntensity={setFlavorIntensity}
          onRemoveFlavor={removeFlavor}
        />
      )}
    >
      {screens[screen] || screens.classes}
    </AppShell>
  );
}
