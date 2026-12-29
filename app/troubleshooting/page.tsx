import React from "react";

const TroubleshootingPage: React.FC = () => {
  return (
    <section className="mx-auto mt-36 flex w-full flex-col items-center px-4">
      <div className="mb-16 text-center">
        <h1
          className="mb-4 whitespace-pre-line text-3xl font-bold text-primary-700"
          data-aos="fade-up"
        >
          Troubleshooting
        </h1>
        <p
          className="whitespace-pre-line text-base text-muted-foreground"
          data-aos="fade-up"
        >
          If you are experiencing issues, write to us and include your operating
          system, the Cortex version and a short description of the problem.
          <br />
          We answer as quickly as we can.
        </p>
        <div className="mt-8">
          <a
            href="mailto:Coumbassaabdoulaye98@gmail.com"
            className="inline-block rounded bg-brand-solid px-6 py-3 font-normal text-brand-fg shadow-md hover:bg-brand-solid-hover focus:outline-none focus:ring-2 focus:ring-brand focus:ring-opacity-50"
          >
            Email Cortex support
          </a>
        </div>
      </div>
    </section>
  );
};

export default TroubleshootingPage;
