-- Horlogerie Dey: initial schema (D-054). One migration for the whole data model, generated
-- from prisma/schema.prisma, plus what Prisma cannot model: the order CHECK constraints (D-034,
-- D-051) and the filterable attributes the storefront relies on (D-027).

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('SUPER_ADMIN', 'ADMIN', 'SELLER', 'CUSTOMER');

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MEN', 'WOMEN', 'UNISEX');

-- CreateEnum
CREATE TYPE "OrderSource" AS ENUM ('WEBSITE', 'BOUTIQUE');

-- CreateEnum
CREATE TYPE "OrderStatus" AS ENUM ('PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "PaymentMethod" AS ENUM ('COD', 'CASH', 'CARD');

-- CreateEnum
CREATE TYPE "DeliveryType" AS ENUM ('HOME', 'STOP_DESK', 'IN_STORE');

-- CreateEnum
CREATE TYPE "StockMovementType" AS ENUM ('ORDER_CONFIRMED', 'ORDER_CANCELLED', 'MANUAL_ADJUSTMENT', 'BOUTIQUE_SALE');

-- CreateEnum
CREATE TYPE "PageKey" AS ENUM ('ABOUT', 'FAQ', 'SHIPPING', 'RETURNS', 'PRIVACY', 'TERMS');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "passwordHash" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'ADMIN',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "mustChangePassword" BOOLEAN NOT NULL DEFAULT false,
    "lastLoginAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sessions" (
    "id" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastSeenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ipAddress" TEXT,
    "userAgent" TEXT,

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "brands" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "imageUrl" TEXT,
    "imagePublicId" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "brands_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "categories" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "nameAr" TEXT NOT NULL,
    "nameFr" TEXT NOT NULL,
    "descriptionAr" TEXT,
    "descriptionFr" TEXT,
    "imageUrl" TEXT,
    "imagePublicId" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "products" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "nameAr" TEXT NOT NULL,
    "nameFr" TEXT NOT NULL,
    "descriptionAr" TEXT NOT NULL,
    "descriptionFr" TEXT NOT NULL,
    "gender" "Gender" NOT NULL DEFAULT 'UNISEX',
    "brandId" TEXT,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product_categories" (
    "productId" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,

    CONSTRAINT "product_categories_pkey" PRIMARY KEY ("productId","categoryId")
);

-- CreateTable
CREATE TABLE "attributes" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "name_ar" TEXT NOT NULL,
    "allow_multiple" BOOLEAN NOT NULL DEFAULT false,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "attributes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "attribute_values" (
    "id" TEXT NOT NULL,
    "attribute_id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "label_ar" TEXT NOT NULL,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "attribute_values_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product_attribute_values" (
    "product_id" TEXT NOT NULL,
    "attribute_value_id" TEXT NOT NULL,

    CONSTRAINT "product_attribute_values_pkey" PRIMARY KEY ("product_id","attribute_value_id")
);

-- CreateTable
CREATE TABLE "product_images" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "publicId" TEXT NOT NULL,
    "altAr" TEXT,
    "altFr" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "variantId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "product_images_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product_variants" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "sku" TEXT NOT NULL,
    "nameAr" TEXT NOT NULL,
    "nameFr" TEXT NOT NULL,
    "price" DECIMAL(12,2) NOT NULL,
    "stockQuantity" INTEGER NOT NULL DEFAULT 0,
    "isDefault" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "product_variants_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "variant_barcodes" (
    "id" TEXT NOT NULL,
    "variantId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "createdById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "variant_barcodes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "stock_movements" (
    "id" TEXT NOT NULL,
    "variantId" TEXT NOT NULL,
    "orderId" TEXT,
    "type" "StockMovementType" NOT NULL,
    "quantity" INTEGER NOT NULL,
    "note" TEXT,
    "createdById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "stock_movements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "delivery_rates" (
    "id" TEXT NOT NULL,
    "wilayaCode" INTEGER NOT NULL,
    "nameAr" TEXT NOT NULL,
    "nameFr" TEXT NOT NULL,
    "homeFee" DECIMAL(12,2) NOT NULL,
    "stopDeskFee" DECIMAL(12,2),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "delivery_rates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "orders" (
    "id" TEXT NOT NULL,
    "orderNumber" TEXT NOT NULL,
    "clientRequestId" TEXT,
    "source" "OrderSource" NOT NULL,
    "status" "OrderStatus" NOT NULL DEFAULT 'PENDING',
    "paymentMethod" "PaymentMethod" NOT NULL DEFAULT 'COD',
    "customerId" TEXT,
    "customerName" TEXT,
    "customerPhone" TEXT,
    "wilayaCode" INTEGER,
    "wilayaName" TEXT,
    "commune" TEXT,
    "communeCode" INTEGER,
    "address" TEXT,
    "customerNote" TEXT,
    "deliveryType" "DeliveryType" NOT NULL,
    "subtotal" DECIMAL(12,2) NOT NULL,
    "discount" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "deliveryFee" DECIMAL(12,2) NOT NULL,
    "total" DECIMAL(12,2) NOT NULL,
    "internalNote" TEXT,
    "cancellationReason" TEXT,
    "createdById" TEXT,
    "confirmedAt" TIMESTAMP(3),
    "shippedAt" TIMESTAMP(3),
    "deliveredAt" TIMESTAMP(3),
    "cancelledAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_items" (
    "id" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "productId" TEXT,
    "variantId" TEXT,
    "productNameAr" TEXT NOT NULL,
    "productNameFr" TEXT NOT NULL,
    "variantNameAr" TEXT NOT NULL,
    "variantNameFr" TEXT NOT NULL,
    "sku" TEXT NOT NULL,
    "unitPrice" DECIMAL(12,2) NOT NULL,
    "quantity" INTEGER NOT NULL,
    "lineTotal" DECIMAL(12,2) NOT NULL,

    CONSTRAINT "order_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_status_history" (
    "id" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "fromStatus" "OrderStatus",
    "toStatus" "OrderStatus" NOT NULL,
    "note" TEXT,
    "changedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "order_status_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "store_settings" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "storeNameAr" TEXT NOT NULL DEFAULT 'ساعات الداي',
    "storeNameFr" TEXT NOT NULL DEFAULT 'Horlogerie Dey',
    "whatsappNumber" TEXT,
    "contactPhone" TEXT,
    "contactEmail" TEXT,
    "addressAr" TEXT,
    "addressFr" TEXT,
    "address_maps_url" TEXT,
    "instagramUrl" TEXT,
    "facebookUrl" TEXT,
    "tiktokUrl" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "store_settings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pages" (
    "key" "PageKey" NOT NULL,
    "titleAr" TEXT NOT NULL,
    "titleFr" TEXT NOT NULL,
    "contentAr" TEXT NOT NULL,
    "contentFr" TEXT NOT NULL,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pages_pkey" PRIMARY KEY ("key")
);

-- CreateTable
CREATE TABLE "faq_items" (
    "id" TEXT NOT NULL,
    "questionFr" TEXT NOT NULL,
    "questionAr" TEXT NOT NULL,
    "answerFr" TEXT NOT NULL,
    "answerAr" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "faq_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");

-- CreateIndex
CREATE UNIQUE INDEX "users_phone_key" ON "users"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "sessions_tokenHash_key" ON "sessions"("tokenHash");

-- CreateIndex
CREATE INDEX "sessions_userId_idx" ON "sessions"("userId");

-- CreateIndex
CREATE INDEX "sessions_expiresAt_idx" ON "sessions"("expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "brands_slug_key" ON "brands"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "brands_name_key" ON "brands"("name");

-- CreateIndex
CREATE UNIQUE INDEX "categories_slug_key" ON "categories"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "products_slug_key" ON "products"("slug");

-- CreateIndex
CREATE INDEX "products_isPublished_publishedAt_idx" ON "products"("isPublished", "publishedAt");

-- CreateIndex
CREATE INDEX "products_brandId_idx" ON "products"("brandId");

-- CreateIndex
CREATE INDEX "products_gender_idx" ON "products"("gender");

-- CreateIndex
CREATE INDEX "product_categories_categoryId_idx" ON "product_categories"("categoryId");

-- CreateIndex
CREATE UNIQUE INDEX "attributes_slug_key" ON "attributes"("slug");

-- CreateIndex
CREATE INDEX "attribute_values_attribute_id_sort_order_idx" ON "attribute_values"("attribute_id", "sort_order");

-- CreateIndex
CREATE UNIQUE INDEX "attribute_values_attribute_id_slug_key" ON "attribute_values"("attribute_id", "slug");

-- CreateIndex
CREATE INDEX "product_attribute_values_attribute_value_id_product_id_idx" ON "product_attribute_values"("attribute_value_id", "product_id");

-- CreateIndex
CREATE UNIQUE INDEX "product_images_publicId_key" ON "product_images"("publicId");

-- CreateIndex
CREATE INDEX "product_images_productId_sortOrder_idx" ON "product_images"("productId", "sortOrder");

-- CreateIndex
CREATE INDEX "product_images_variantId_idx" ON "product_images"("variantId");

-- CreateIndex
CREATE UNIQUE INDEX "product_variants_sku_key" ON "product_variants"("sku");

-- CreateIndex
CREATE INDEX "product_variants_productId_sortOrder_idx" ON "product_variants"("productId", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "variant_barcodes_code_key" ON "variant_barcodes"("code");

-- CreateIndex
CREATE INDEX "variant_barcodes_variantId_idx" ON "variant_barcodes"("variantId");

-- CreateIndex
CREATE INDEX "stock_movements_variantId_createdAt_idx" ON "stock_movements"("variantId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "stock_movements_orderId_variantId_type_key" ON "stock_movements"("orderId", "variantId", "type");

-- CreateIndex
CREATE UNIQUE INDEX "delivery_rates_wilayaCode_key" ON "delivery_rates"("wilayaCode");

-- CreateIndex
CREATE UNIQUE INDEX "orders_orderNumber_key" ON "orders"("orderNumber");

-- CreateIndex
CREATE UNIQUE INDEX "orders_clientRequestId_key" ON "orders"("clientRequestId");

-- CreateIndex
CREATE INDEX "orders_status_createdAt_idx" ON "orders"("status", "createdAt");

-- CreateIndex
CREATE INDEX "orders_source_createdAt_idx" ON "orders"("source", "createdAt");

-- CreateIndex
CREATE INDEX "orders_customerPhone_idx" ON "orders"("customerPhone");

-- CreateIndex
CREATE INDEX "order_items_orderId_idx" ON "order_items"("orderId");

-- CreateIndex
CREATE INDEX "order_items_variantId_idx" ON "order_items"("variantId");

-- CreateIndex
CREATE INDEX "order_status_history_orderId_createdAt_idx" ON "order_status_history"("orderId", "createdAt");

-- CreateIndex
CREATE INDEX "faq_items_sortOrder_idx" ON "faq_items"("sortOrder");

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "brands"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_categories" ADD CONSTRAINT "product_categories_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_categories" ADD CONSTRAINT "product_categories_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attribute_values" ADD CONSTRAINT "attribute_values_attribute_id_fkey" FOREIGN KEY ("attribute_id") REFERENCES "attributes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_attribute_values" ADD CONSTRAINT "product_attribute_values_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_attribute_values" ADD CONSTRAINT "product_attribute_values_attribute_value_id_fkey" FOREIGN KEY ("attribute_value_id") REFERENCES "attribute_values"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_images" ADD CONSTRAINT "product_images_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_images" ADD CONSTRAINT "product_images_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "product_variants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_variants" ADD CONSTRAINT "product_variants_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "variant_barcodes" ADD CONSTRAINT "variant_barcodes_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "product_variants"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "variant_barcodes" ADD CONSTRAINT "variant_barcodes_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stock_movements" ADD CONSTRAINT "stock_movements_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "product_variants"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stock_movements" ADD CONSTRAINT "stock_movements_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stock_movements" ADD CONSTRAINT "stock_movements_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orders" ADD CONSTRAINT "orders_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orders" ADD CONSTRAINT "orders_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "product_variants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_status_history" ADD CONSTRAINT "order_status_history_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_status_history" ADD CONSTRAINT "order_status_history_changedById_fkey" FOREIGN KEY ("changedById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- ---------------------------------------------------------------------------
-- Order invariants (D-034, D-051). Prisma does not model CHECK constraints; they live only here.
-- ---------------------------------------------------------------------------

-- Website orders keep the customer and delivery snapshots; the detailed address is optional.
ALTER TABLE "orders" ADD CONSTRAINT "orders_website_delivery_check" CHECK (
  "source"::text <> 'WEBSITE' OR (
    "customerName" IS NOT NULL AND "customerPhone" IS NOT NULL AND "wilayaCode" IS NOT NULL
    AND "wilayaName" IS NOT NULL AND "commune" IS NOT NULL
  )
);
-- Boutique sales, and only they, are handed over in store.
ALTER TABLE "orders" ADD CONSTRAINT "orders_in_store_check" CHECK (
  ("source"::text = 'BOUTIQUE') = ("deliveryType"::text = 'IN_STORE')
);
-- A discount is never negative and never exceeds the subtotal.
ALTER TABLE "orders" ADD CONSTRAINT "orders_discount_check" CHECK (
  "discount" >= 0 AND "discount" <= "subtotal"
);

-- ---------------------------------------------------------------------------
-- Filterable attributes (D-027): reference data with fixed ids. Gender is single-choice.
-- ---------------------------------------------------------------------------

INSERT INTO "attributes" ("id", "slug", "name", "name_ar", "allow_multiple", "sort_order", "updated_at") VALUES
  ('attr_case_size', 'case-size', 'Taille du boîtier', 'حجم العلبة', false, 4, CURRENT_TIMESTAMP),
  ('attr_display', 'display', 'Affichage', 'نوع العرض', false, 2, CURRENT_TIMESTAMP),
  ('attr_gender', 'gender', 'Genre', 'الجنس', false, 0, CURRENT_TIMESTAMP),
  ('attr_movement', 'movement', 'Mouvement', 'الحركة', false, 1, CURRENT_TIMESTAMP),
  ('attr_strap', 'strap', 'Bracelet', 'السوار', false, 3, CURRENT_TIMESTAMP),
  ('attr_water_resistance', 'water-resistance', 'Étanchéité', 'مقاومة الماء', false, 5, CURRENT_TIMESTAMP);

INSERT INTO "attribute_values" ("id", "attribute_id", "slug", "label", "label_ar", "sort_order", "updated_at") VALUES
  ('attrval_case_large', 'attr_case_size', 'large', 'Grand (41–44 mm)', 'كبير (41–44 مم)', 2, CURRENT_TIMESTAMP),
  ('attrval_case_medium', 'attr_case_size', 'medium', 'Moyen (36–40 mm)', 'متوسط (36–40 مم)', 1, CURRENT_TIMESTAMP),
  ('attrval_case_oversized', 'attr_case_size', 'oversized', 'Très grand (45 mm et +)', 'كبير جداً (45 مم فأكثر)', 3, CURRENT_TIMESTAMP),
  ('attrval_case_small', 'attr_case_size', 'small', 'Petit (< 36 mm)', 'صغير (أقل من 36 مم)', 0, CURRENT_TIMESTAMP),
  ('attrval_display_anadigi', 'attr_display', 'ana-digi', 'Analogique-numérique', 'عقارب ورقمية', 2, CURRENT_TIMESTAMP),
  ('attrval_display_analog', 'attr_display', 'analog', 'Analogique', 'عقارب', 0, CURRENT_TIMESTAMP),
  ('attrval_display_digital', 'attr_display', 'digital', 'Numérique', 'رقمية', 1, CURRENT_TIMESTAMP),
  ('attrval_gender_kids', 'attr_gender', 'kids', 'Enfant', 'أطفال', 3, CURRENT_TIMESTAMP),
  ('attrval_gender_men', 'attr_gender', 'men', 'Homme', 'رجال', 0, CURRENT_TIMESTAMP),
  ('attrval_gender_unisex', 'attr_gender', 'unisex', 'Mixte', 'للجنسين', 2, CURRENT_TIMESTAMP),
  ('attrval_gender_women', 'attr_gender', 'women', 'Femme', 'نساء', 1, CURRENT_TIMESTAMP),
  ('attrval_movement_auto', 'attr_movement', 'automatic', 'Automatique', 'أوتوماتيكية', 0, CURRENT_TIMESTAMP),
  ('attrval_movement_kinetic', 'attr_movement', 'kinetic', 'Kinetic', 'كينتيك', 4, CURRENT_TIMESTAMP),
  ('attrval_movement_manual', 'attr_movement', 'manual', 'Remontage manuel', 'تعبئة يدوية', 1, CURRENT_TIMESTAMP),
  ('attrval_movement_quartz', 'attr_movement', 'quartz', 'Quartz', 'كوارتز', 2, CURRENT_TIMESTAMP),
  ('attrval_movement_smart', 'attr_movement', 'smart', 'Connectée', 'ذكية', 5, CURRENT_TIMESTAMP),
  ('attrval_movement_solar', 'attr_movement', 'solar', 'Solaire', 'شمسية', 3, CURRENT_TIMESTAMP),
  ('attrval_strap_ceramic', 'attr_strap', 'ceramic', 'Céramique', 'سيراميك', 5, CURRENT_TIMESTAMP),
  ('attrval_strap_leather', 'attr_strap', 'leather', 'Cuir', 'جلد', 0, CURRENT_TIMESTAMP),
  ('attrval_strap_mesh', 'attr_strap', 'mesh', 'Maille milanaise', 'شبكي', 2, CURRENT_TIMESTAMP),
  ('attrval_strap_metal', 'attr_strap', 'metal-bracelet', 'Bracelet métal', 'سوار معدني', 1, CURRENT_TIMESTAMP),
  ('attrval_strap_nato', 'attr_strap', 'nato-fabric', 'NATO / tissu', 'ناتو / قماش', 4, CURRENT_TIMESTAMP),
  ('attrval_strap_rubber', 'attr_strap', 'rubber-silicone', 'Caoutchouc / silicone', 'مطاط / سيليكون', 3, CURRENT_TIMESTAMP),
  ('attrval_wr_100', 'attr_water_resistance', '100m', '100 m', '100 م', 2, CURRENT_TIMESTAMP),
  ('attrval_wr_200', 'attr_water_resistance', '200m-plus', '200 m et +', '200 م فأكثر', 3, CURRENT_TIMESTAMP),
  ('attrval_wr_30', 'attr_water_resistance', '30m', '30 m', '30 م', 0, CURRENT_TIMESTAMP),
  ('attrval_wr_50', 'attr_water_resistance', '50m', '50 m', '50 م', 1, CURRENT_TIMESTAMP);
