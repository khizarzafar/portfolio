export default function About() {
  return (
    <section className="about wrap section section--paper" id="about" aria-labelledby="about-title">
      <h2 id="about-title" className="display about__title">
        Data first.
        <br />
        Model second.
        <br />
        Product last.
      </h2>
      <div className="about__body">
        <p className="lead">
          I’m Khizar, an AI and ML engineer who builds with data. Most of the work in machine learning happens
          before the model: understanding the problem, cleaning the data, deciding what a good answer looks like.
        </p>
        <p>
          I started out writing C++ and C# programs, moved into Python and statistics, and now train models and
          wrap them in APIs and interfaces so they can be used outside a notebook. Lately I’m building
          retrieval pipelines that let language models answer from real course material.
        </p>
        <dl className="facts">
          <div>
            <dt>Focus</dt>
            <dd>Machine learning, RAG and data analysis</dd>
          </div>
          <div>
            <dt>Main language</dt>
            <dd>Python</dd>
          </div>
          <div>
            <dt>Ships with</dt>
            <dd>FastAPI, Streamlit and Docker</dd>
          </div>
          <div>
            <dt>Available for</dt>
            <dd>Freelance projects and full-time roles</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
