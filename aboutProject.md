"Create a dashboard that maintains a 'Single Source of Truth' for cryptocurrency data, where the UI reacts instantly to user input without re-fetching unnecessary data."

API LINK : https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1

<!--
   * Assignment Goal
      Build a functional single-page React component that fetches top cryptocurrency data, displays it, allows client-side searching, and handles UI status updates smoothly.

   !Project Requirements
   -     1. Data Fetching & Lifecycle
             Fetch top coin data from [https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1](https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1).

             Trigger the request inside a useEffect hook on initial render.

              Store the returned coin array in a useState hook.

///////
-         2. UI States & Robustness
            Loading State: Render a loading spinner or skeleton UI while waiting for the response.

            Error State: Catch any HTTP or network errors and render an error alert message.

            Empty State: Display a "No coins matched your search" fallback if filtered results are empty.

////////

-         3. Interactive Search (Derived State)

            Add a controlled text <input> at the top.

            Filter coins locally in memory based on whether the coin name or symbol includes the typed string.

            Constraint: Do not call the API again when the search input changes. Calculate the filtered array dynamically in render scope.

//////////

-         4. Data Presentation & Conditional Logic

            Render a table or card grid displaying: Image, Name, Symbol, Current Price, and 24h Price Change Percentage.

             Dynamically color the 24h change value: Green for positive values ($> 0$), Red for negative values ($< 0$).




 -->

Project: Live Crypto Price Tracker (React)Goal: Build a functional single-page React component that fetches top cryptocurrency data and enables real-time client-side filtering.Tech Stack: React, useState, useEffect, fetch API.API Endpoint:[https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1](https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1)Core Requirements:Data Lifecycle: Fetch on initial mount; store in useState.UI States: Handle loading (spinner/skeleton), error (catch block), and empty (no search results found).Derived State: Implement a controlled <input> that filters the coins array in memory (do not re-fetch on every keystroke).Conditional Rendering:Map through the filtered array.Display: Image, Name, Symbol, Price, and 24h Change.Style: Green text for positive 24h change ($> 0$), red for negative ($< 0$).Current Task: I need help writing/formatting the code for this component so it is clean, modular, and ready to be pasted into a .md file for documentation. Please provide the implementation and explain the logic briefly. PS> do not give me the code, base your answer that makes me try things and figure things out
