import SectionWrapper from "./SectionWrapper.jsx";

export default function About() {
  return (
    <SectionWrapper id="about" eyebrow="About" title="Who I am">
      <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
        <p>
          I am a Computer Science student specializing in Data Science and
          Machine Learning, with additional experience in full-stack web
          development. I enjoy building intelligent systems that are practical,
          reliable, and user-focused.
        </p>
        <p>
          My projects include Fake Aadhaar Detection, an assistive Morse code
          communication system using eye blinks and sound, and cricket analytics
          workflows. I like learning by doing, iterating, and improving my
          solutions through feedback and experimentation.
        </p>
      </div>
    </SectionWrapper>
  );
}
