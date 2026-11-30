import './Bottom.css';

const STEPS = [
  { id: '01', title: 'Идея' },
  { id: '02', title: 'Подход' },
  { id: '03', title: 'Результат' },
];

export default function BottomSteps() {
  return (
    <section className="bottom-steps">
      {STEPS.map((step) => (
        <div key={step.id} className="step-card">
          <span className="step-card__num">{step.id}</span>
          <span className="step-card__title">{step.title}</span>
        </div>
      ))}
    </section>
  );
}