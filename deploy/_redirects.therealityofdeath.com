# Site B — therealityofdeath.com redirect map
# Deploy ONE of these ways (see README → "Cutover"):
#   Option 1 (recommended): a tiny second Cloudflare Pages project serving only
#     therealityofdeath.com, containing ONLY this _redirects file, or
#   Option 2: Cloudflare Bulk Redirects on the therealityofdeath.com zone with
#     the same pairs.
#
# Do NOT paste this into the main project's public/_redirects: the "/" rule
# there would redirect alignedwithheaven.net's homepage as well.

/                          https://alignedwithheaven.net/books/the-reality-of-death-are-you-ready/   301
/the-book/                 https://alignedwithheaven.net/books/the-reality-of-death-are-you-ready/   301
/the-audience/             https://alignedwithheaven.net/books/the-reality-of-death-are-you-ready/audience/   301
/about-dr-gregory/         https://alignedwithheaven.net/about/                                      301
/speaking-and-media/       https://alignedwithheaven.net/speaking/                                    301
/contact/                  https://alignedwithheaven.net/contact/                                     301
/leadmagnet/               https://alignedwithheaven.net/books/the-reality-of-death-are-you-ready/free-resource/   301
/aligned-with-heaven/      https://alignedwithheaven.net/                                             301
/support-aligned-with-heaven-download-link/  https://alignedwithheaven.net/give/                       301
/blog-posts/               https://alignedwithheaven.net/blog/                                        301
/hello-world/              https://alignedwithheaven.net/blog/                                        301
/category/uncategorized/   https://alignedwithheaven.net/blog/                                        301
/author/angelokeon/        https://alignedwithheaven.net/about/                                       301
/wp-json/*                 https://alignedwithheaven.net/                                             301
/feed/                     https://alignedwithheaven.net/f.rss                                        301
