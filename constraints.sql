BEGIN;
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'categories_lr7_check_1' AND conrelid = 'public.categories'::regclass) THEN
    ALTER TABLE public.categories ADD CONSTRAINT categories_lr7_check_1 CHECK (category_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'categories_lr7_check_2' AND conrelid = 'public.categories'::regclass) THEN
    ALTER TABLE public.categories ADD CONSTRAINT categories_lr7_check_2 CHECK (parent_id <> category_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'restaurants_lr7_check_1' AND conrelid = 'public.restaurants'::regclass) THEN
    ALTER TABLE public.restaurants ADD CONSTRAINT restaurants_lr7_check_1 CHECK (restaurant_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'customers_lr7_check_1' AND conrelid = 'public.customers'::regclass) THEN
    ALTER TABLE public.customers ADD CONSTRAINT customers_lr7_check_1 CHECK (customer_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pay_methods_lr7_check_1' AND conrelid = 'public.pay_methods'::regclass) THEN
    ALTER TABLE public.pay_methods ADD CONSTRAINT pay_methods_lr7_check_1 CHECK (method_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'statuses_lr7_check_1' AND conrelid = 'public.statuses'::regclass) THEN
    ALTER TABLE public.statuses ADD CONSTRAINT statuses_lr7_check_1 CHECK (status_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'couriers_lr7_check_1' AND conrelid = 'public.couriers'::regclass) THEN
    ALTER TABLE public.couriers ADD CONSTRAINT couriers_lr7_check_1 CHECK (courier_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'ingredients_lr7_check_1' AND conrelid = 'public.ingredients'::regclass) THEN
    ALTER TABLE public.ingredients ADD CONSTRAINT ingredients_lr7_check_1 CHECK (ingredient_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'dishes_lr7_check_1' AND conrelid = 'public.dishes'::regclass) THEN
    ALTER TABLE public.dishes ADD CONSTRAINT dishes_lr7_check_1 CHECK (dish_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'dishes_lr7_check_2' AND conrelid = 'public.dishes'::regclass) THEN
    ALTER TABLE public.dishes ADD CONSTRAINT dishes_lr7_check_2 CHECK (weight_g > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'orders_lr7_check_1' AND conrelid = 'public.orders'::regclass) THEN
    ALTER TABLE public.orders ADD CONSTRAINT orders_lr7_check_1 CHECK (order_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'orders_lr7_check_2' AND conrelid = 'public.orders'::regclass) THEN
    ALTER TABLE public.orders ADD CONSTRAINT orders_lr7_check_2 CHECK (delivery_fee >= 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'dish_prices_lr7_check_1' AND conrelid = 'public.dish_prices'::regclass) THEN
    ALTER TABLE public.dish_prices ADD CONSTRAINT dish_prices_lr7_check_1 CHECK (price_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'dish_prices_lr7_check_2' AND conrelid = 'public.dish_prices'::regclass) THEN
    ALTER TABLE public.dish_prices ADD CONSTRAINT dish_prices_lr7_check_2 CHECK (price >= 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'dish_prices_lr7_check_3' AND conrelid = 'public.dish_prices'::regclass) THEN
    ALTER TABLE public.dish_prices ADD CONSTRAINT dish_prices_lr7_check_3 CHECK (ends_at > starts_at);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'order_items_lr7_check_1' AND conrelid = 'public.order_items'::regclass) THEN
    ALTER TABLE public.order_items ADD CONSTRAINT order_items_lr7_check_1 CHECK (item_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'order_items_lr7_check_2' AND conrelid = 'public.order_items'::regclass) THEN
    ALTER TABLE public.order_items ADD CONSTRAINT order_items_lr7_check_2 CHECK (quantity > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'order_items_lr7_check_3' AND conrelid = 'public.order_items'::regclass) THEN
    ALTER TABLE public.order_items ADD CONSTRAINT order_items_lr7_check_3 CHECK (unit_price >= 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'payments_lr7_check_1' AND conrelid = 'public.payments'::regclass) THEN
    ALTER TABLE public.payments ADD CONSTRAINT payments_lr7_check_1 CHECK (payment_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'payments_lr7_check_2' AND conrelid = 'public.payments'::regclass) THEN
    ALTER TABLE public.payments ADD CONSTRAINT payments_lr7_check_2 CHECK (amount > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'payments_lr7_check_3' AND conrelid = 'public.payments'::regclass) THEN
    ALTER TABLE public.payments ADD CONSTRAINT payments_lr7_check_3 CHECK (result IN ('Ожидание', 'Успех', 'Отказ'));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'deliveries_lr7_check_1' AND conrelid = 'public.deliveries'::regclass) THEN
    ALTER TABLE public.deliveries ADD CONSTRAINT deliveries_lr7_check_1 CHECK (delivery_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'deliveries_lr7_check_2' AND conrelid = 'public.deliveries'::regclass) THEN
    ALTER TABLE public.deliveries ADD CONSTRAINT deliveries_lr7_check_2 CHECK (picked_at >= assigned_at);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'deliveries_lr7_check_3' AND conrelid = 'public.deliveries'::regclass) THEN
    ALTER TABLE public.deliveries ADD CONSTRAINT deliveries_lr7_check_3 CHECK (delivered_at IS NULL OR (picked_at IS NOT NULL AND delivered_at >= picked_at));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'status_history_lr7_check_1' AND conrelid = 'public.status_history'::regclass) THEN
    ALTER TABLE public.status_history ADD CONSTRAINT status_history_lr7_check_1 CHECK (event_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'reviews_lr7_check_1' AND conrelid = 'public.reviews'::regclass) THEN
    ALTER TABLE public.reviews ADD CONSTRAINT reviews_lr7_check_1 CHECK (review_id > 0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'reviews_lr7_check_2' AND conrelid = 'public.reviews'::regclass) THEN
    ALTER TABLE public.reviews ADD CONSTRAINT reviews_lr7_check_2 CHECK (rating BETWEEN 1 AND 5);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'recipe_items_lr7_check_1' AND conrelid = 'public.recipe_items'::regclass) THEN
    ALTER TABLE public.recipe_items ADD CONSTRAINT recipe_items_lr7_check_1 CHECK (grams > 0);
  END IF;
END $$;

CREATE OR REPLACE VIEW public.orders_with_total AS
SELECT o.*, o.delivery_fee + COALESCE(t.subtotal, 0) AS total_amount
FROM public.orders o
LEFT JOIN (SELECT order_id, SUM(quantity * unit_price) AS subtotal
           FROM public.order_items GROUP BY order_id) t ON t.order_id = o.order_id;

CREATE UNIQUE INDEX IF NOT EXISTS one_success ON public.payments (order_id)
WHERE result = 'Успех';
COMMIT;
