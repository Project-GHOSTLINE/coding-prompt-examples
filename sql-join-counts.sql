.headers on
WITH orders(id, cents) AS (VALUES (1,1200),(2,1200),(3,500)),
items(order_id) AS (VALUES (1),(1),(2))
SELECT SUM(o.cents) AS joined, SUM(DISTINCT o.cents) AS distinct_amounts,
       (SELECT SUM(x.cents) FROM orders x
        WHERE EXISTS (SELECT 1 FROM items i WHERE i.order_id=x.id)) AS eligible
FROM orders o JOIN items i ON i.order_id=o.id;
