# Review scraper demo by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/review-scraper-demo/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Parse fictional store reviews into dates, star ratings and comments. Compare monthly averages and filter the sample by a word or phrase.

![Review scraper demo showing the sample rating history](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20review-scraper-demo) and mention `review-scraper-demo`.

## Try the example

The five sample reviews average 3.40 stars. March averages 4.00 and April averages 3.00. Search for `delivery` to compare three matching comments. Check **Only ratings of 3 or lower** to narrow the results to two.

Each block starts with a YYYY-MM-DD date, a middle dot and a rating from 1/5 to 5/5. Put the comment on the next line. The export contains the matching comments, dates and scores.

This independent example uses fictional data and runs entirely in your browser. It never fetches a live page or connects to an account.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/review-scraper-demo/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("2026-03-04 · 5/5\nEarly delivery.").mean); // 5
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
