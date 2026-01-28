function ListsComponent() {
  return (
    <section className="lists">
      <h2 className="lists__title">🐾 Choosing a Cat Breed</h2>

      <p className="lists__description">
        Click on a breed name to learn more about it.
      </p>

      <div className="lists__content">
        {/* UNORDERED LIST */}
        <div className="lists__block">
          <h3>Popular Breeds</h3>

          <ul className="lists__unordered">
            <li>
              <a
                href="https://en.wikipedia.org/wiki/Siamese_cat"
                target="_blank"
                rel="noreferrer"
              >
                Siamese Cat
              </a>
              <ul>
                <li>Very active</li>
                <li>Highly social</li>
              </ul>
            </li>

            <li>
              <a
                href="https://en.wikipedia.org/wiki/Maine_Coon"
                target="_blank"
                rel="noreferrer"
              >
                Maine Coon
              </a>
              <ul>
                <li>Large-sized breed</li>
                <li>Calm and friendly</li>
              </ul>
            </li>

            <li>
              <a
                href="https://en.wikipedia.org/wiki/Sphynx_cat"
                target="_blank"
                rel="noreferrer"
              >
                Sphynx
              </a>
              <ul>
                <li>Hairless</li>
                <li>Loves warmth</li>
              </ul>
            </li>
          </ul>
        </div>

        {/* ORDERED LIST */}
        <div className="lists__block">
          <h3>How to Choose a Cat</h3>

          <ol className="lists__ordered">
            <li>
              Determine your living conditions
              <ol>
                <li>Apartment</li>
                <li>House</li>
              </ol>
            </li>

            <li>
              Choose the coat type
              <ol>
                <li>Short-haired</li>
                <li>Long-haired</li>
                <li>Hairless</li>
              </ol>
            </li>

            <li>
              Consider the personality
              <ol>
                <li>Active</li>
                <li>Calm</li>
              </ol>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default ListsComponent;
