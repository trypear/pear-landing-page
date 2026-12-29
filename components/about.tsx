"use client";

import React from "react";
import Footer from "./footer";
import CTA from "./cta";

const AboutComponent: React.FC = () => {
  return (
    <>
      <div className="w-full px-6">
        <section className="mx-auto mb-[68px] mt-[122px] flex max-w-[1049px] flex-col gap-[68px]">
          <div className="flex flex-col gap-5">
            <div className="font-mono text-sm text-foreground">
              CORTEX IS MADE FOR YOUR NEXT PROJECT.
            </div>
            <h1 className="text-[44px] font-semibold text-foreground">
              About Cortex
            </h1>
            <p className="text-xl text-ink-secondary">
              Any idea you have, Cortex is here to help you build it. Cortex is
              an AI code editor with a suite of the best AI tools to allow you
              to make what you want. Not just for prototyping, but for a long
              lifespan of added features and growth.
            </p>
            <span className="text-xl text-ink-secondary">
              Just remember to make what excites!
            </span>
          </div>

          <div className="flex flex-col gap-10">
            <span className="text-[44px] font-semibold text-foreground">
              Features - stay tuned for Cortex V2!
            </span>

            <div className="items-center justify-center lg:flex-col">
              {/* //Section 1 */}
              <div className="mx-auto grid w-full max-w-3xl gap-5 lg:max-w-[1049px] lg:grid-cols-2">
                <div className="mx-auto w-full rounded-xl bg-surface p-7 pb-0">
                  <div className="flex h-full flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-end justify-between">
                        <span className="text-2xl font-medium">
                          Cortex Creator
                          <br />
                          (Coming Soon)
                        </span>
                        <span className="mb-1 text-sm font-normal text-ink-tertiary">
                          Powered by Roo Code / Cline
                        </span>
                      </div>
                      <p className="text-base text-ink-secondary">
                        Create new projects from scratch! Cortex ensures your
                        project adheres to the latest technologies and best
                        practices.
                      </p>
                    </div>
                    <div className="flex items-center justify-center">
                      <img
                        src="/images/CortexCreatorVector.svg"
                        alt="Cortex Creator"
                        className="h-auto w-full"
                        width={240}
                        height={240}
                      />
                    </div>
                  </div>
                </div>

                <div className="mx-auto w-full rounded-xl bg-surface p-7 pb-0">
                  <div className="flex h-full flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-end justify-between">
                        <span className="text-2xl font-medium">
                          Cortex Agent
                        </span>
                        <span className="mb-1 text-sm font-normal text-ink-tertiary">
                          Powered by Roo Code / Cline
                        </span>
                      </div>
                      <p className="text-base text-ink-secondary">
                        Coding agent that can automatically code features and
                        fix bugs for you.
                      </p>
                    </div>
                    <div className="flex items-center justify-center">
                      <img
                        src="/images/CortexAgentVector.svg"
                        alt="Cortex Agent"
                        className="h-auto w-full"
                        width={240}
                        height={240}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* //Section 2 */}
              <div className="mx-auto mt-5 grid w-full max-w-3xl gap-5 lg:max-w-[1049px] lg:grid-cols-2">
                <div className="mx-auto w-full rounded-xl bg-surface p-7 pb-0">
                  <div className="flex h-full flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-end justify-between">
                        <span className="text-2xl font-medium">
                          Cortex Router
                        </span>
                      </div>
                      <p className="text-base text-ink-secondary">
                        Automatically use the best AI on the market.
                      </p>
                    </div>
                    <div className="flex items-center justify-center">
                      <img
                        src="/images/CortexRouterVector.svg"
                        alt="Cortex Creator"
                        className="h-auto w-full"
                        width={240}
                        height={240}
                      />
                    </div>
                  </div>
                </div>

                <div className="mx-auto w-full rounded-xl bg-surface p-7 pb-0">
                  <div className="flex h-full flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-end justify-between">
                        <span className="text-2xl font-medium">
                          Cortex Chat
                        </span>
                        <span className="mb-1 text-sm font-normal text-ink-tertiary">
                          Powered by Continue
                        </span>
                      </div>
                      <p className="text-base text-ink-secondary">
                        Make edits in your codebase.
                      </p>
                    </div>
                    <div className="flex items-center justify-center">
                      <img
                        src="/images/CortexChatVector.svg"
                        alt="Cortex Agent"
                        className="h-auto w-full"
                        width={240}
                        height={240}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* //Section 3 */}
              <div className="mx-auto mt-5 grid w-full max-w-3xl gap-5 lg:max-w-[1049px] lg:grid-cols-2">
                <div className="mx-auto w-full rounded-xl bg-surface p-7 pb-0">
                  <div className="flex h-full flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-end justify-between">
                        <span className="text-2xl font-medium">
                          Cortex Login
                          <br />
                          (Coming Soon)
                        </span>
                        <span className="mb-1 text-sm font-normal text-ink-tertiary">
                          Powered by Cortex
                        </span>
                      </div>
                      <p className="text-base text-ink-secondary">
                        Almost all projects require users to login. Let Cortex
                        help you with this with best practices and the latest
                        tools.
                      </p>
                    </div>
                    <div className="flex items-center justify-center">
                      <img
                        src="/images/CortexLoginVector.svg"
                        alt="Cortex Creator"
                        className="h-auto w-full"
                        width={240}
                        height={240}
                      />
                    </div>
                  </div>
                </div>

                <div className="mx-auto w-full rounded-xl bg-surface p-7 pb-0">
                  <div className="flex h-full flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-end justify-between">
                        <span className="text-2xl font-medium">
                          Cortex Launch
                          <br />
                          (Coming Soon)
                        </span>
                        <span className="mb-1 text-sm font-normal text-ink-tertiary">
                          Powered by Netlify
                        </span>
                      </div>
                      <p className="text-base text-ink-secondary">
                        Launches your web projects onto to internet so you can
                        share with everyone.
                      </p>
                    </div>
                    <div className="flex items-center justify-center">
                      <img
                        src="/images/CortexLaunchVector.svg"
                        alt="Cortex Agent"
                        className="h-auto w-full"
                        width={240}
                        height={240}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex justify-center text-2xl font-medium text-ink-secondary">
                ...and many more!
              </div>
            </div>
          </div>
        </section>
      </div>
      <CTA />
      <Footer />
    </>
  );
};

export default AboutComponent;
