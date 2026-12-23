import Image from "next/image";
import Link from "next/link";

import { FollowOnLinkedIn } from "@/components/articles/FollowOnLinkedIn";

const sourceLink =
  "font-normal text-accent underline underline-offset-2 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Diagram({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="my-6 lg:my-8">
      <Image
        src={src}
        alt={alt}
        width={1024}
        height={704}
        className="w-full h-auto rounded-lg"
      />
    </figure>
  );
}

export function FourStrategiesAiEra() {
  return (
    <>
      <p>
        Over the past six months I have watched three companies use their apps
        in ways I didn&apos;t expect.
      </p>

      <p>
        At the airport in Cagliari, Ryanair offered me a coffee while I was
        queueing for security, to be{" "}
        <a
          href="https://www.ryanair.com/ie/en/plan-trip/travel-extras/inflight"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          brought to my seat on the plane
        </a>
        . An airline was going after the customers of the coffee bars in the
        departure hall. In New York, Starbucks was using its app to take
        pressure off busy shops while giving customers another reason to come
        back. In Seoul, the translation app Papago had begun showing visitors
        what to buy and where to go.
      </p>

      <p>
        In each case, the app had taken on a role well beyond the one it started
        with. After more than twenty years of building mobile products, I
        believe this is where app teams should now be looking for their
        advantage.
      </p>

      <p>
        The reason is competition. AI has made apps quick and cheap to build.
        About 560,000 new ones reached the App Store in the first half of 2026,
        roughly double the pace of a year earlier, while{" "}
        <a
          href="https://9to5mac.com/2026/07/20/report-app-store-added-nearly-as-many-new-apps-in-h1-2026-as-in-all-of-2025"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          downloads grew by only 2%
        </a>
        . Far more apps are now competing for almost the same number of
        downloads.
      </p>

      <p>
        Most teams respond by working harder on what they already have: a
        smoother sign-up, a better-timed paywall, another price test. That work
        pays, and I have done plenty of it myself. But your rivals can do it
        too, and with the same AI tools they can do it faster than before. A
        more durable advantage comes from offering something your app
        doesn&apos;t offer today.
      </p>

      <h2 className="text-subheader mt-8">
        Two questions that show you where to look
      </h2>

      <p>
        Most successful apps start by serving one goal well. Ryanair&apos;s app
        gets you onto a plane. Google Translate helps you understand a menu. To
        see how you could go beyond your own starting point, ask two questions.
      </p>

      <ol className="list-decimal pl-8 space-y-2">
        <li>
          <strong>Which goal will you serve?</strong> You can take on more steps
          around the goal you already serve, or serve another goal altogether.
        </li>
        <li>
          <strong>Where will the new value appear?</strong> It can stay on the
          phone, or reach into the real world.
        </li>
      </ol>

      <p>
        Together, the answers give you four strategies. I&apos;ll start with the
        one closest to what most apps already do.
      </p>

      <Diagram
        src="/images/four-strategies-matrix-empty.png"
        alt="An empty two-by-two with your app today in the middle. Columns: new value on the phone, new value in the real world. Rows: serve more steps around the same goal, serve another user goal."
      />

      <h2 className="text-subheader mt-8">1. Deepen: take on the next step</h2>

      <p>
        People have long discovered hotels on TikTok, but until recently they
        had to go elsewhere to book one. With{" "}
        <a
          href="https://newsroom.tiktok.com/introducing-tiktok-go"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          TikTok GO
        </a>
        , launched in May 2026, users in the US can reserve hotels, tours and
        attractions inside the app, through partners such as Booking.com and
        Expedia. The traveller&apos;s goal is the same as before. What has
        changed is that TikTok now covers the step where money changes hands.
      </p>

      <p>
        The extra step can also come earlier. Rightmove, the UK property site,
        helps people find a house. Long before they make an offer, though, many
        want to know what a home is worth. Rightmove&apos;s{" "}
        <a
          href="https://www.rightmove.co.uk/house-value.html"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          instant valuation
        </a>{" "}
        answers that question, and gives people a reason to visit before they
        are ready to move.
      </p>

      <Diagram
        src="/images/four-strategies-deepen.png"
        alt="Deepen added at the top left: more steps around the same goal, on the phone. TikTok goes from finding a hotel to reserving it in the app."
      />

      <p>
        <strong>Where to look:</strong> Study the ten minutes before people open
        your app and the ten minutes after they close it. Wherever they turn to
        another company, you have a candidate. This is the easiest of the four
        strategies to spot, so assume your competitors have spotted it too and
        move quickly.
      </p>

      <h2 className="text-subheader mt-8">
        2. Elevate: connect the app to real life
      </h2>

      <p>
        I know this strategy from the inside, because I look after mobile at
        Pearson.
      </p>

      <p>
        An English lesson at school lasts around 45 minutes. When the bell goes,
        much of the practice stops with it. We already had Mondly, a consumer
        language app with more than 140 million downloads, and we used its
        capabilities to build an app for schools that follows the same
        coursebook as the class. Students can go home and work on exactly what
        their teacher covered that day.
      </p>

      <p>
        Each side gives the other something it lacks. The app offers what is
        hard to organise in a full classroom: time for every student to speak,
        games that make repetition enjoyable, and spaced repetition, which
        brings a new word back after one day, then three, then six. The
        classroom provides what learning apps often struggle to create, which is
        structure, a teacher&apos;s guidance and a reason to keep going.
        Learning continues beyond the bell, and students come to the next lesson
        better prepared.
      </p>

      <Diagram
        src="/images/four-strategies-elevate.png"
        alt="Elevate added at the top right: more steps around the same goal, in the real world. Pearson links practice in an app with lessons that continue beyond the bell."
      />

      <p>
        Starbucks applies the same principle to a busy coffee shop. Since May
        2026, customers in North America have been able to{" "}
        <a
          href="https://about.starbucks.com/press/2026/making-it-easier-to-plan-your-starbucks-visit/"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          choose a five-minute pickup slot
        </a>{" "}
        in the app. A system called Smart Queue balances those orders with the
        ones from the café and the drive-through, which helps to{" "}
        <a
          href="https://about.starbucks.com/press/2026/supporting-the-moments-that-matter-with-artificial-intelligence/"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          keep production in rhythm at peak hours
        </a>
        . Customers can plan their visit, and the shop gets a steadier flow of
        work. Companies often run efficiency and customer experience as separate
        programmes. Here, one feature serves both.
      </p>

      <p>
        <strong>Where to look:</strong> List what your users already do offline
        to reach the same goal. Then ask what your app could add to that
        activity, and what the activity could add to your app. The strongest
        ideas work in both directions.
      </p>

      <FollowOnLinkedIn />

      <h2 className="text-subheader mt-8">
        3. Broaden: put your strengths to another use
      </h2>

      <p>
        The next two strategies go further, because they serve a goal your app
        wasn&apos;t built for.
      </p>

      <p>
        People usually open a translator because they don&apos;t want to learn
        the language, or don&apos;t have time to. Even so, Google Translate
        introduced{" "}
        <a
          href="https://www.techcrunch.com/2025/08/26/google-translate-takes-on-duolingo-with-new-language-learning-tools/"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          a practice feature
        </a>{" "}
        in 2025, with listening and speaking sessions matched to the user&apos;s
        level. For Google this is a short step, since it already has the
        language technology. For the user it is a different goal. Someone
        pointing a phone at a menu is trying to order dinner.
      </p>

      <p>
        Papago, owned by the South Korean internet company Naver, started from
        the same place and took another route. Every sign and product label that
        visitors translate says something about what interests them. In October
        2026 Papago turned that information into{" "}
        <a
          href="https://www.navercorp.com/en/media/pressReleasesDetail?seq=10034773"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          Trend
        </a>
        , which shows the products and places that international visitors look up
        most, with links to directions and reservations.
      </p>

      <p>
        Google built on its technology and Papago built on its data. Neither had
        to start from scratch.
      </p>

      <Diagram
        src="/images/four-strategies-broaden.png"
        alt="Broaden added at the bottom left: another goal, on the phone. Google Translate goes from translating a phrase to practising the language."
      />

      <p>
        <strong>Where to look:</strong> Write down what your app can do and what
        it knows, without mentioning your current users. Teams tend to describe
        their product through the audience they already have, which makes other
        uses hard to see. Then ask who else would value each item on the list,
        and for what.
      </p>

      <h2 className="text-subheader mt-8">4. Cross over: enter another industry</h2>

      <p>
        The message from Ryanair reached me in that security queue at 8:28 in
        the morning. I may well have been thinking about coffee already, but an
        airline&apos;s app had never been the place to get one. That business
        belonged to the coffee bars on the other side of security.
      </p>

      <p>
        Ryanair already had most of what it needed to compete with them: coffee
        on board, a crew to serve it and a passenger with a seat number. The app
        added a way to reach me before the coffee bars could. Coffee is only one
        of the things Ryanair now sells this way, as I describe in{" "}
        <Link
          href="/articles/ryanair-app-profit-engine"
          className="font-normal text-accent underline underline-offset-2 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          How Ryanair Turned Its Mobile App into a Profit Engine
        </Link>
        .
      </p>

      <p>
        This is the most ambitious of the four strategies, and it asks the most
        of an organisation. Sending a notification is easy. Getting the right
        coffee to the right seat takes people, stock and training, and customers
        will judge you against companies that do it for a living.
      </p>

      <Diagram
        src="/images/four-strategies-crossover.png"
        alt="The complete two-by-two with Cross over added at the bottom right: another goal, in the real world. Ryanair goes from showing your boarding pass to ordering coffee in the departure hall and getting it at your seat."
      />

      <p>
        <strong>Where to look:</strong> Picture where people are when they open
        your app, and what they are about to spend money on. If a company from
        another industry is about to serve them, ask whether you could do it
        with what you already have.
      </p>

      <h2 className="text-subheader mt-8">How to choose</h2>

      <p>
        The top row usually carries less risk. When an app takes on another step
        towards a goal it already serves, users see the logic straight away. The
        bottom row asks for more trust, because people have to accept you in a
        role they didn&apos;t expect. In return, it opens up spending that your
        current app never touches.
      </p>

      <p>
        Beyond that, let your assets decide. AI can generate screens and
        features. It can&apos;t generate Papago&apos;s data, Pearson&apos;s
        coursebooks, Starbucks&apos; coffee shops or Ryanair&apos;s cabin crew.
        The best idea for you is the one that rests on something your rivals
        would struggle to get.
      </p>

      <p>
        Be prepared to choose again. What surprises users today will soon be
        something they expect, and ordering a coffee from the security queue may
        feel ordinary in a few years. I would revisit these two questions at
        least once a year.
      </p>

      <h2 className="text-subheader mt-8">What to do tomorrow</h2>

      <ol className="list-decimal pl-8 space-y-2">
        <li>
          <strong>State the goal your app serves, in one sentence.</strong> If
          your team gives you several different answers, settle that first.
        </li>
        <li>
          <strong>Find one idea for each of the four strategies.</strong> Insist
          on all four. Teams tend to stop at Deepen, because it feels most
          familiar.
        </li>
        <li>
          <strong>Ask what each idea rests on.</strong> Look for data, content,
          partners or people that a rival can&apos;t easily get. Be wary of any
          idea that rests on features alone.
        </li>
        <li>
          <strong>Repeat the exercise for a different customer.</strong> Our
          schools app came from asking who else could use what we had built for
          consumers. I explore that question in{" "}
          <Link
            href="/articles/mobile-revenue-beyond-the-paywall"
            className="font-normal text-accent underline underline-offset-2 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Mobile Revenue Beyond the Paywall
          </Link>
          .
        </li>
      </ol>

      <p>
        Keep optimising the app you have, because it pays for everything else.
        But reserve part of your roadmap for what lies beyond it. Ryanair,
        Starbucks and Papago all had apps that already worked. They still asked
        what else those apps could do for the person holding the phone.
      </p>

      <p className="text-sm italic opacity-70">
        This way of thinking runs through my book,{" "}
        <Link
          href="/pocket-winners"
          className="font-normal not-italic text-accent underline underline-offset-2 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Pocket Winners
        </Link>
        , on what separates the apps people keep from the ones they forget.
      </p>
    </>
  );
}
