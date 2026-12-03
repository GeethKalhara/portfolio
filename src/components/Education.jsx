import './Education.css'

export const educationData = [
  {
    title: 'G.C.E. Advanced Level',
    institution: 'Asoka vidyalaya - Colombo 10',
    year: '2023',
    description: 'Physical Science Stream',
  },
  {
    title: 'BSc Computer Science (UG)',
    institution: 'University of Colombo School of Computing',
    year: '2025 — Present',
    description:
      'Exploring software engineering, algorithms and computer science.',
  },
]

export default function Education() {
  return (
    <section className="education" aria-labelledby="education-title">
      <div className="education__inner">
        <h2 className="education__title" id="education-title">
          Education
        </h2>
        <ol className="education-timeline">
          {educationData.map((item) => (
            <li
              className="education-timeline__item"
              key={`${item.title}-${item.year}`}
            >
              <p className="education-timeline__year">{item.year}</p>
              <span className="education-timeline__marker" aria-hidden="true" />
              <div className="education-timeline__details">
                <h3>{item.title}</h3>
                <p className="education-timeline__institution">
                  {item.institution}
                </p>
                <p className="education-timeline__description">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}