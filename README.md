# Coding prompt examples · Exemples de programmation

Pick a question, predict the result, then run the file. Each link opens the corresponding prompt on [Coding Prompts](https://coding-prompts.dev/). See [how three targeted cases catch bugs that routine checks miss](https://coding-prompts.dev/methodology#test-cases).

Choisis une question, prédis le résultat et exécute le fichier. Chaque lien mène au prompt correspondant sur [Coding Prompts en français](https://coding-prompts.dev/fr). Découvre [trois tests ciblés qui révèlent des bogues passés inaperçus](https://coding-prompts.dev/fr/methodology#test-cases).

| File · Fichier | English | Français |
| --- | --- | --- |
| [`cart-reload.cjs`](./cart-reload.cjs) | [Can reloading change the quantity?](https://coding-prompts.dev/debug-prompt) | [Un rechargement peut-il modifier la quantité ?](https://coding-prompts.dev/fr/debug-prompt) |
| [`catalog-search.cjs`](./catalog-search.cjs) | [Should “the” match “Thé”?](https://coding-prompts.dev/build-prompt) | [« the » doit-il trouver « Thé » ?](https://coding-prompts.dev/fr/build-prompt) |
| [`duplicate-orders.cjs`](./duplicate-orders.cjs) | [Two calls or two saved orders?](https://coding-prompts.dev/review-prompt) | [Deux appels ou deux commandes enregistrées ?](https://coding-prompts.dev/fr/review-prompt) |
| [`invoice-date.py`](./invoice-date.py) | [When does March 1 become February 29?](https://coding-prompts.dev/refactor-prompt) | [Quand le 1er mars devient-il le 29 février ?](https://coding-prompts.dev/fr/refactor-prompt) |
| [`refund.test.js`](./refund.test.js) | [Which refund catches a rounding error?](https://coding-prompts.dev/tests-prompt) | [Quel remboursement révèle une erreur d’arrondi ?](https://coding-prompts.dev/fr/tests-prompt) |
| [`session-expiry.cjs`](./session-expiry.cjs) | [What happens at the expiry boundary?](https://coding-prompts.dev/explain-prompt) | [Que se passe-t-il à l’instant d’expiration ?](https://coding-prompts.dev/fr/explain-prompt) |
| [`javascript-search.cjs`](./javascript-search.cjs) | [Why does “ tea ” miss Tea and Teapot?](https://coding-prompts.dev/javascript-search) | [Pourquoi « tea » avec des espaces ne trouve-t-il ni Tea ni Teapot ?](https://coding-prompts.dev/fr/javascript-search) |
| [`python-rounding.py`](./python-rounding.py) | [Why does Python round 2.5 to 2?](https://coding-prompts.dev/python-rounding) | [Pourquoi Python arrondit-il 2,5 à 2 ?](https://coding-prompts.dev/fr/python-rounding) |
| [`sql-join-counts.sql`](./sql-join-counts.sql) | [Why does a join inflate my total?](https://coding-prompts.dev/sql-join-counts) | [Pourquoi une jointure gonfle-t-elle le total ?](https://coding-prompts.dev/fr/sql-join-counts) |

## Try a one-character change · Change un seul caractère

Run `node session-expiry.cjs`. In a copy, change `now < expires` to `now <= expires` and run it again. The session still opens at second 99 and redirects at 101. Only second 100 exposes the extra second of access. Ask your assistant to check that exact instant when you write the prompt.

Lance `node session-expiry.cjs`. Dans une copie, remplace `now < expires` par `now <= expires` et relance le script. La session s’ouvre toujours à 99 secondes et la redirection a toujours lieu à 101. Seul le test à 100 révèle la seconde d’accès en trop. Dans ton prompt, demande à ton assistant de vérifier cet instant précis.

## Run the examples · Exécuter les exemples

Run each command from the folder containing the files. Use Node.js for `.cjs`, Python 3.9 or later for `.py` and the SQLite CLI for `.sql`. The invoice example needs time zone data for `America/Toronto`. For the refund test, copy `refund.test.js` into a project with Vitest 4 installed and run its command there.

Lance chaque commande dans le dossier des fichiers. Utilise Node.js pour les fichiers `.cjs`, Python 3.9 ou plus récent pour les fichiers `.py` et la ligne de commande SQLite pour le fichier `.sql`. La facture nécessite les données du fuseau `America/Toronto`. Pour le test de remboursement, copie `refund.test.js` dans un projet équipé de Vitest 4 et lance sa commande dans ce projet.

We ran the nine files on December 22, 2026 with Node.js 25.6.0, Python 3.9.6, SQLite 3.54.0 and Vitest 4.1.12.

Nous avons exécuté les neuf fichiers le 22 décembre 2026 avec Node.js 25.6.0, Python 3.9.6, SQLite 3.54.0 et Vitest 4.1.12.

## Expected results · Résultats attendus

These small examples use fictional data. Compare the output with the block below each command, then change one input at a time. Check the behavior in your own application before adopting a change.

Ces exemples utilisent des données fictives. Compare la sortie au bloc sous chaque commande, puis modifie une seule entrée à la fois. Vérifie le comportement dans ton application avant d’adopter une modification.

### `cart-reload.cjs`

Two reloads keep the total at $12. Add the same item again, save the cart and reload. Both the addition and the final reload must show $24. The test rejects a restore that adds the saved quantity twice or always returns one item.

Deux rechargements laissent le total à 12 $. Ajoute à nouveau le même article, enregistre le panier et recharge la page. Le total doit afficher 24 $ après l’ajout et après le dernier rechargement. Le test rejette une restauration qui double la quantité ou qui la ramène toujours à un.

~~~sh
node cart-reload.cjs
~~~

~~~text
12 12 24 24
~~~

### `catalog-search.cjs`

Compare the matches for ` THE `, `cacao` and an empty query. The filter ignores accents for matching and preserves the original labels. Keyboard focus needs a separate browser test.

Compare les résultats pour ` THE `, `cacao` et une recherche vide. Le filtre ignore les accents et conserve les libellés d’origine. Vérifie séparément le parcours au clavier dans un navigateur.

~~~sh
node catalog-search.cjs
~~~

~~~text
["Thé","Théière"]
[]
["Thé","Théière","Café"]
~~~

### `duplicate-orders.cjs`

Each row shows calls and saved orders. Two calls can pass the same check before either writes. A local Set simulates uniqueness in one process. Test database constraints separately.

Chaque ligne indique les appels puis les commandes enregistrées. Deux appels peuvent réussir la même vérification avant la première écriture. Un Set simule l’unicité dans un seul processus. Teste séparément les contraintes de la base.

~~~sh
node duplicate-orders.cjs
~~~

~~~text
2 2
2 1
~~~

### `invoice-date.py`

The first column shows the invoice date and the second shows the PDF date. March 1, 2024 at 02:00 UTC falls on February 29 in Toronto. The assertions compare both functions before and after refactoring, including their signatures. Try removing the keyword-only restriction on `timestamp` in the new `pdf_date` function.

La première colonne indique la date de la facture, la seconde celle du PDF. Le 1er mars 2024 à 2 h UTC, on est encore le 29 février à Toronto. Les assertions comparent le résultat et la signature des deux fonctions avant et après la refactorisation. Essaie de retirer l’astérisque et la virgule avant `timestamp` dans la nouvelle fonction `pdf_date`.

~~~sh
python3 invoice-date.py
~~~

~~~text
2024-02-29 2024-02-29
2024-03-01 2024-03-01
- -
~~~

### `refund.test.js`

Check the pass count. In a temporary copy, replace `Math.round` with `Math.floor`. Only the five-cent case should fail because half of five rounds up to three under this rule.

Vérifie le nombre de tests réussis. Dans une copie temporaire, remplace `Math.round` par `Math.floor`. Seul le cas de cinq cents doit échouer, car la règle arrondit deux cents et demi à trois.

~~~sh
npx vitest run refund.test.js
~~~

~~~text
4 passed
~~~

### `session-expiry.cjs`

The redirect starts at second 100, including equality. This example assumes an already verified session and tests only the time comparison.

La redirection commence dès la seconde 100, égalité comprise. Cet exemple suppose que la session a déjà été vérifiée et teste uniquement la comparaison des heures.

~~~sh
node session-expiry.cjs
~~~

~~~text
99 account
100 redirect /login
101 redirect /login
~~~

### `javascript-search.cjs`

The first three rows show the original and corrected matches side by side. Trimming and lowercasing change only the first result. The fourth line is false because lowercasing leaves the accent intact. In search, fold runs once on the query and once per label. The last two checks find “Thé” with “THE” and “the” with “Thé”. Filtering keeps the original spelling and order.

Les trois premières lignes comparent les résultats avant et après correction. Seule la première recherche change. La quatrième ligne donne false car le passage en minuscules conserve l’accent. Dans search, fold traite la saisie une fois, puis chaque libellé. Les deux derniers tests trouvent « Thé » avec « THE » et « the » avec « Thé ». Le filtre conserve l’orthographe et l’ordre des libellés.

~~~sh
node javascript-search.cjs
~~~

~~~text
[[],["Tea","Teapot"]]
[[],[]]
[["Tea","Teapot","Coffee"],["Tea","Teapot","Coffee"]]
false
true
true
~~~

### `python-rounding.py`

The first three rows give the price, the result of round() and the half-up result, all in cents. Only the five-cent item distinguishes the two rules. On the last line, rounding two refunds separately gives six cents. Rounding the combined refund gives five.

Les trois premières lignes donnent le prix, le résultat de round() et celui de ROUND_HALF_UP, en cents. Seul l’article de cinq cents distingue les deux règles. À la dernière ligne, l’arrondi des deux remboursements séparés donne six cents. L’arrondi sur le total en donne cinq.

~~~sh
python3 python-rounding.py
~~~

~~~text
4 2 2
5 2 3
6 3 3
6 5
~~~

### `sql-join-counts.sql`

The joined column sums three rows. The distinct_amounts column keeps only one copy of 1200 because DISTINCT compares amounts. The eligible column counts orders 1 and 2 separately and excludes order 3, which has no items.

La colonne joined additionne trois lignes. La colonne distinct_amounts ne conserve qu’une occurrence de 1 200, car DISTINCT compare les montants. La colonne eligible compte les commandes 1 et 2 séparément et exclut la commande 3, sans article.

~~~sh
sqlite3 :memory: < sql-join-counts.sql
~~~

~~~text
joined|distinct_amounts|eligible
3600|1200|2400
~~~
