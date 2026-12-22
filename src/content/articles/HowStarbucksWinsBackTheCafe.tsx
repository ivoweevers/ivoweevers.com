import Image from "next/image";

import { FollowOnLinkedIn } from "@/components/articles/FollowOnLinkedIn";
import { BigStat } from "@/components/articles/DataViz";

const sourceLink =
  "font-normal text-accent underline underline-offset-2 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function HowStarbucksWinsBackTheCafe() {
  return (
    <>
      <p>
        On a recent trip to New York I ordered a few coffees in the Starbucks
        app, walked in, picked them up and left, having hardly said a word to
        anyone behind the counter. As a mobile experience, it was close to
        perfect.
      </p>

      <figure className="my-2">
        <Image
          src="/images/starbucks-pickup-store.png"
          alt="A Starbucks Pick Up storefront with wood panelling and a pickup window"
          width={348}
          height={348}
          className="mx-auto w-full max-w-[420px] h-auto rounded-lg"
        />
        <figcaption className="mt-2 text-center text-sm italic opacity-70">
          Starbucks Pick Up: fast, convenient, and exactly the format the
          company is moving away from.
        </figcaption>
      </figure>

      <p>
        The irony is that Starbucks wants less of exactly that. Last year its
        CEO, Brian Niccol, admitted that the chain had been{" "}
        <a
          href="https://www.fastcompany.com/91396661/inside-brian-niccols-bold-starbucks-redesign"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          creating soulless vessels to just hand people coffee
        </a>
        . It is now{" "}
        <a
          href="https://www.ktvu.com/news/starbucks-closing-pickup-only-stores"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          closing or converting
        </a>{" "}
        its 80 to 90 pickup-only stores, while bringing back the comfy seats and
        condiment bars.
      </p>

      <p>
        It would be easy to read this as a retreat from mobile, but the numbers
        point the other way. After holding at 31% of transactions in its own US
        stores for a year and a half, mobile orders{" "}
        <a
          href="https://s203.q4cdn.com/326826266/files/doc_financials/2026/q3/Q3-FY26-Digital-IR-Dashboard.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          climbed to 33% in 2026
        </a>
        .
      </p>

      <p>
        That makes Starbucks a timely case study. Now that AI has made it easy
        to build an app, the harder question is how to get a real business
        advantage out of one. Starbucks has found it in three places: owning the
        customer relationship, looking after its best customers and running a
        smoother operation. What ties them together is the caf&eacute; itself.
      </p>

      <h2 className="text-subheader mt-8">Owning the Customer Relationship</h2>

      <p>
        When a customer pays cash at the till, Starbucks knows what it sold, but
        not who bought it or whether that person will ever return.
      </p>

      <p>
        The app changes that, because ordering, payment and loyalty all sit in
        one place, and that place belongs to Starbucks:
      </p>

      <ul className="list-disc pl-8 space-y-2">
        <li>It knows who is ordering, and what they usually have</li>
        <li>It can reach them directly, without paying for an ad</li>
        <li>It holds their payment method, so the next order takes a few taps</li>
        <li>And it often holds their money too&hellip;</li>
      </ul>

      <p>
        That last point is the remarkable one. According to{" "}
        <a
          href="https://www.sec.gov/Archives/edgar/data/0000829224/000082922426000162/sbux-20260927.htm"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          its latest annual report
        </a>
        , Starbucks was holding almost $1.7 billion in loaded cards and
        unredeemed loyalty Stars, which means that many customers have paid for
        their coffee long before anyone makes it.
      </p>

      <BigStat
        value="$1.7bn"
        label="loaded onto cards and unredeemed Stars"
        caption="Many customers have paid Starbucks for their coffee long before anyone makes it."
      />

      <p>
        Delivery is the next piece. Today those orders can start on platforms
        such as DoorDash and Uber Eats, where Starbucks is one logo among many,
        but from early 2027 it will{" "}
        <a
          href="https://s203.q4cdn.com/326826266/files/content_files/Q4-FY26-SBUX-Transcript.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          start building delivery into its own app
        </a>
        . The coffee will taste the same, but the relationship with the person
        drinking it will belong to Starbucks.
      </p>

      <h2 className="text-subheader mt-8">Getting Closer to the Best Customers</h2>

      <p>
        Some of those relationships are worth far more than others. Starbucks
        has a record{" "}
        <a
          href="https://s203.q4cdn.com/326826266/files/content_files/Q4-FY26-SBUX-Transcript.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          36 million active Rewards members
        </a>{" "}
        in the US, and in its own stores there they account for{" "}
        <a
          href="https://s203.q4cdn.com/326826266/files/doc_financials/2026/q3/Q3-FY26-Digital-IR-Dashboard.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          59% of what is spent
        </a>
        .
      </p>

      <figure className="my-2">
        <Image
          src="/images/starbucks-app-rewards.png"
          alt="Starbucks app home screen showing a rewards balance of 7 of 15 Stars"
          width={868}
          height={1024}
          className="mx-auto w-full max-w-[320px] h-auto rounded-lg"
        />
        <figcaption className="mt-2 text-center text-sm italic opacity-70">
          The app is where the loyalty programme comes to life: your Stars, your
          offers and how far you are from the next level.
        </figcaption>
      </figure>

      <p>
        Members don&apos;t have to order on their phone, but the app is where
        the programme comes to life, showing them their Stars, their offers and
        how far they are from the next level.
      </p>

      <p>
        Those levels are new. In March 2026 Starbucks{" "}
        <a
          href="https://about.starbucks.com/press/2026/starbucks-unveils-reimagined-loyalty-program-to-deliver-more-meaningful-value-personalization-and-engagement-to-members/"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          rebuilt the programme
        </a>{" "}
        around three of them, Green, Gold and Reserve, so that the more you
        spend, the faster you earn: a Green member gets one Star per dollar, a
        Reserve member 1.7. At the top, the rewards move beyond free drinks to
        private events and trips to places like Tokyo and Milan.
      </p>

      <p>
        This is where many loyalty programmes get it wrong, by handing everyone
        the same discount, including the people who would have bought anyway.
        Starbucks gives its regulars status instead, along with a reason to
        protect it.
      </p>

      <p>
        The early signs are good. Niccol says that more members are moving into
        the higher-frequency levels, and that members led the growth in both
        sales and transactions last quarter.
      </p>

      <FollowOnLinkedIn />

      <h2 className="text-subheader mt-8">Fixing the Operation Behind the App</h2>

      <p>
        Loyal customers ordering more often sounds like pure good news, until
        someone has to make all those drinks. Starbucks found out the hard way
        that a successful app can also make a business worse.
      </p>

      <p>
        Mobile Order &amp; Pay made ordering effortless, but it did nothing for
        the barista on the other side of the counter. In early 2025 Niccol
        described orders{" "}
        <a
          href="https://qz.com/starbucks-mobile-order-labor-barista-workflow-051926"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          flooding in faster than customers could arrive
        </a>
        , leaving finished drinks waiting on the counter while people in the
        queue watched coffees being made for customers who weren&apos;t even
        there.
      </p>

      <p>
        What it needed was better coordination behind the app, not a prettier
        app. An algorithm called Smart Queue now decides the order in which
        drinks are made across caf&eacute;, drive-thru and mobile, with a target
        of{" "}
        <a
          href="https://www.fastcompany.com/91396661/inside-brian-niccols-bold-starbucks-redesign"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          four minutes in store and twelve for app orders
        </a>
        .
      </p>

      <figure className="my-2">
        <Image
          src="/images/starbucks-app-pickup.jpg"
          alt="Two Starbucks app screens: scheduling a pickup time and receiving pickup instructions"
          width={554}
          height={554}
          className="mx-auto w-full max-w-[480px] h-auto rounded-lg"
        />
        <figcaption className="mt-2 text-center text-sm italic opacity-70">
          Scheduled pickup lets the app shape demand, not just take the order.
        </figcaption>
      </figure>

      <p>
        Since May 2026, customers have also been able to{" "}
        <a
          href="https://about.starbucks.com/press/2026/making-it-easier-to-plan-your-starbucks-visit/"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          choose a five-minute pickup slot
        </a>{" "}
        up to an hour ahead, based on what each store can handle. And because an
        algorithm can&apos;t steam milk, Starbucks has put more staff on at busy
        times as well.
      </p>

      <p>
        The queue has become easier to manage. By late 2025, more than 80% of
        its own caf&eacute;s were{" "}
        <a
          href="https://qz.com/starbucks-mobile-order-labor-barista-workflow-051926"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          averaging four minutes or less
        </a>
        , and with scheduled pickup the app now does more than take the order:
        it helps to shape demand, so that a morning rush becomes something a
        store can plan for.
      </p>

      <p>
        It isn&apos;t solved everywhere. The baristas&apos; union still wants
        stores to be able to switch off mobile ordering when they are
        overwhelmed, which is a useful reminder that an app is only as good as
        the operation behind it.
      </p>

      <h2 className="text-subheader mt-8">The Caf&eacute; Is the Hero</h2>

      <p>So if a third of your orders come from a phone, why invest in armchairs?</p>

      <p>
        Because the caf&eacute; is what makes the app worth opening. Niccol
        expects to{" "}
        <a
          href="https://www.fastcompany.com/91396661/inside-brian-niccols-bold-starbucks-redesign"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          win more drive-thru and mobile orders
        </a>{" "}
        thanks to the times when people do sit down in the caf&eacute;, which he
        describes as a{" "}
        <a
          href="https://www.restaurantbusinessonline.com/financing/starbucks-focus-its-cafe-experience-isnt-just-about-its-dine-customers"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          halo that lifts every other channel
        </a>
        .
      </p>

      <p>
        Starbucks is putting money behind that idea. It plans to bring back
        30,000 seats over the next few years, and has already{" "}
        <a
          href="https://s203.q4cdn.com/326826266/files/content_files/Q4-FY26-SBUX-Transcript.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          refreshed more than 1,700 coffeehouses
        </a>{" "}
        in North America, with another 2,000 planned for the coming year. The
        caf&eacute; becomes the shop window, and the app turns the good feeling
        it creates into a habit.
      </p>

      <BigStat
        value="+7.7%"
        label="US same-store sales growth"
        caption="In the final quarter of Starbucks' 2026 financial year — helped by staffing, service and the stores themselves improving together."
      />

      <p>
        It seems to be working: in the last quarter of its 2026 financial year,
        US same-store sales{" "}
        <a
          href="https://about.starbucks.com/press/2026/starbucks-reports-q4-full-fiscal-year-2026-results/"
          target="_blank"
          rel="noopener noreferrer"
          className={sourceLink}
        >
          grew 7.7%
        </a>
        .
      </p>

      <p>
        The app can&apos;t take all the credit, since staffing, service and the
        stores themselves improved too. But that is the point, because each of
        them makes the others work better.
      </p>

      <h2 className="text-subheader mt-8">The Lesson</h2>

      <p>
        With AI, a small team can now build a decent ordering app in a fraction
        of the time it used to take, and so can your competitor. The app itself
        is no longer the advantage.
      </p>

      <p>
        What can&apos;t be generated in a weekend is everything Starbucks has
        connected to it: millions of direct customer relationships, a loyalty
        programme people care about, stores that can handle the demand, and a
        place people like to be.
      </p>

      <p>So before you decide what to build, it is worth asking:</p>

      <ul className="list-disc pl-8 space-y-2">
        <li>Does it give us a direct relationship we don&apos;t own today?</li>
        <li>Does it make our best customers more loyal?</li>
        <li>Does it make the operation run better, or just busier?</li>
        <li>Does it strengthen the thing people love us for?</li>
      </ul>

      <p>
        That is the <em>Mobile Mindset</em> in practice: start with what mobile
        can change about the business, and only then with the screens.
      </p>

      <h2 className="text-subheader mt-8">Closer to Home</h2>

      <p>
        I spend part of my life in Sardinia, and thanks to the new direct
        flights to JFK, New York is now easy to reach. Back in Cagliari, a good
        coffee bar doesn&apos;t need an app, because the barista is the loyalty
        programme and knows both your face and your order.
      </p>

      <p>
        In New York, nobody behind the counter knew me, but the app did: it had
        my name, my order and my payment details before I walked in. That is
        what Starbucks is really using it for, to know millions of customers the
        way a good barista knows the regulars.
      </p>

      <p>
        The app can remember who you are and what you drink. Making you feel
        welcome is still up to the caf&eacute;.
      </p>
    </>
  );
}
