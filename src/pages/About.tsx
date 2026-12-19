import { Engraving } from "../components/Engraving";
import { Portrait } from "../components/Portrait";

export function About() {
  return (
    <div className="page">
      <header className="about-head">
        <h1>About</h1>
        <Portrait />
        <div className="reading">
          <p>
            Since I was a child, I have always wanted to do something meaningful. More than that, I have always wanted to live
            with dreams and passions, even when those dreams changed over time.
          </p>
          <p>
            When I was little, I wanted to become a mad scientist. Later, as I started studying physics, I imagined myself
            following that path more seriously. Then I became interested in finance and economics, and I chose to move in that
            direction without really knowing whether it would be the road that would help me build the life I had in mind.
          </p>
          <p>
            I still do not know that for sure. I think life has to be lived fully, not passively, but with awareness of the
            choices we make and the consequences they create. Without that, there is no future worth building.
          </p>
        </div>
      </header>

      <section className="place">
        <Engraving
          src="/photos/ridge.webp"
          alt="Giovanni on a snowy ridge with an ice axe and crampons, valleys behind him"
          width={1350}
          height={1800}
          centre={[0.5, 0.66]}
        />
        <div className="reading">
          <h2>Outside</h2>
          <p>
            One of my biggest dreams is to visit every country in the world: every culture, every food, every place that changes
            the way I look at things. I know it will take time, money, and trade-offs, but it is one of the things I want most.
          </p>
          <p>
            I also love drawing, skiing, hiking, being on a boat, swimming, and diving. That is the version of myself I want to
            keep building: curious, restless, and close to the things that make life feel larger.
          </p>
        </div>
      </section>

      <section className="place place--text">
        <h2>Inside</h2>
        <div className="reading">
          <p>
            I love cinema, and more broadly I love stories: fiction, true stories, imagined worlds, dragons, superheroes, manga,
            anime, comics, videogames, everything that lets a person enter another life for a while. Some people would call that
            nerdy. That is fine with me. If loving what I see as beauty and art makes me a nerd, then I would rather be the
            biggest nerd in history.
          </p>
          <p>
            Games belong to that same instinct for me: competitive, single-player, multiplayer. They are not an escape from life;
            they are a way of wanting to live more than one life. Super Smash Bros was a big part of my childhood, and I also
            played competitive tournaments when I was younger.
          </p>
          <p>At a table it's chess, Catan or Magic: The Gathering.</p>
        </div>
      </section>
    </div>
  );
}
