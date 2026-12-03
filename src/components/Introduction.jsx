import './introduction.css'
import portrait from '../assets/geeth-portrait.png'

export default function Introduction() {
  return (
    <>
      <section className="intro" aria-labelledby="intro-title">
        <div className="intro-container">
          <div className="intro-text">
            <h1 id="intro-title">Hello, I&apos;m Geeth!</h1>
            <p>
              Hey! I&apos;m Geeth, a Computer Science undergraduate with a
              passion for technology and building things that make a
              difference. I enjoy exploring new ideas, solving problems, and
              turning creative concepts into practical solutions. I&apos;m
              always curious, eager to learn, and excited about what I can
              create next.
            </p>
          </div>

          <div className="intro-img">
            <img src={portrait} alt="Portrait of Geeth" />
          </div>
        </div>
      </section>
      <hr className="divider" />
    </>
  )
}