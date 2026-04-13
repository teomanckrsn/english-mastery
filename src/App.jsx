import { useState, useCallback, useRef, useEffect } from "react";
import { ASSESSMENT_QUESTIONS, LEVELS, LEVEL_DETAILS } from "./data/questions";
import { CATEGORIES, PRACTICE_PROMPTS } from "./data/prompts";
import WelcomeScreen from "./screens/Welcome";
import AssessmentScreen from "./screens/Assessment";
import ResultScreen from "./screens/Result";
import LearnScreen from "./screens/Learn";
import PracticeScreen from "./screens/Practice";
import ChatScreen from "./screens/Chat";

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [level, setLevel] = useState(null);
  const [score, setScore] = useState(0);
  const [selectedCat, setSelectedCat] = useState(null);
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [chatContext, setChatContext] = useState(null);

  const startAssessment = () => {
    setScreen("assessment");
    setQIndex(0);
    setAnswers([]);
    setScore(0);
  };

  const handleAssessmentComplete = (finalAnswers, finalScore) => {
    const pct = finalScore / ASSESSMENT_QUESTIONS.length;
    let lv;
    if (pct <= 0.25) lv = 0;
    else if (pct <= 0.5) lv = 1;
    else if (pct <= 0.75) lv = 2;
    else lv = 3;
    setLevel(lv);
    setScore(finalScore);
    setScreen("result");
  };

  const startLearn = () => {
    setScreen("learn");
    setSelectedCat(null);
  };

  const selectCategory = (catId) => {
    setSelectedCat(catId);
    setPracticeIndex(0);
    setScreen("practice");
  };

  const startChat = (category, prompt) => {
    setChatContext({ category, prompt });
    setScreen("chat");
  };

  const goBack = (to) => {
    if (to === "learn") { setSelectedCat(null); }
    setScreen(to);
  };

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "0 12px" }}>
      {screen === "welcome" && (
        <WelcomeScreen onStart={startAssessment} />
      )}
      {screen === "assessment" && (
        <AssessmentScreen
          questions={ASSESSMENT_QUESTIONS}
          onComplete={handleAssessmentComplete}
        />
      )}
      {screen === "result" && (
        <ResultScreen
          score={score}
          total={ASSESSMENT_QUESTIONS.length}
          level={level}
          levelInfo={LEVEL_DETAILS[level]}
          onContinue={startLearn}
        />
      )}
      {screen === "learn" && (
        <LearnScreen
          level={level}
          categories={CATEGORIES}
          prompts={PRACTICE_PROMPTS}
          onSelectCategory={selectCategory}
          onStartChat={startChat}
          onRetakeTest={startAssessment}
        />
      )}
      {screen === "practice" && selectedCat && (
        <PracticeScreen
          category={CATEGORIES.find(c => c.id === selectedCat)}
          items={PRACTICE_PROMPTS[selectedCat]}
          index={practiceIndex}
          onNext={() => setPracticeIndex(i => (i + 1) % PRACTICE_PROMPTS[selectedCat].length)}
          onChat={(prompt) => startChat(selectedCat, prompt)}
          onBack={() => goBack("learn")}
        />
      )}
      {screen === "chat" && chatContext && (
        <ChatScreen
          category={chatContext.category}
          prompt={chatContext.prompt}
          level={LEVELS[level || 1]}
          onBack={() => goBack(selectedCat ? "practice" : "learn")}
        />
      )}
    </div>
  );
}
