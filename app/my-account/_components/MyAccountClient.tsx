"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AccountOrder,
  AccountReviewItem,
  AccountShippingAddress,
  AccountUser,
  AccountWishlistItem,
  DEFAULT_ACCOUNT_USER,
  MY_ACCOUNT_STORAGE_KEY,
} from "./myAccountData";
import MyAccountDashboard from "./MyAccountDashboard";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import {
  useGetMeQuery,
  useLogoutApiMutation,
  useLogoutAllDevicesMutation,
  useDeleteMyAccountMutation,
  useUpdateProfileMutation,
} from "@/lib/feature/auth/authApi";
import {
  useGetMyOrdersQuery,
  useCancelMyOrderMutation,
  useGetMyAddressesQuery,
  useCreateAddressMutation,
  useUpdateAddressMutation,
  useSetDefaultAddressMutation,
  useDeleteAddressMutation,
  useGetMyReviewsQuery,
  useGetMyWishlistQuery,
  useToggleWishlistMutation,
} from "@/lib/feature/commerce/commerceApi";
import { useGetProductsQuery } from "@/lib/feature/catalog/catalogApi";
import { getRecentlyViewedIds } from "@/app/(home)/_components/digic-deals/browsingHistory";
import {
  digicDealsProducts,
  laptopProducts,
  mobileProducts,
} from "@/app/(home)/_components/digic-deals/digicDealsData";
import {
  hashIdToNumber,
  mapBackendProductToDealCard,
} from "@/app/(home)/_lib/storefrontMappers";
import { RecentlyViewedItem } from "./myAccountData";
import { logOut, updateUser } from "@/lib/feature/auth/authSlice";
import { useCartActions } from "@/lib/feature/commerce/useCartActions";
import { parseMoney } from "@/lib/feature/commerce/cartSlice";
import { MyAccountSkeleton } from "@/components/skeletons/CommerceSkeletons";

export default function MyAccountClient() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { addProductToCart } = useCartActions();
  const {
    user: authUser,
    isAuthenticated,
    isHydrated: authHydrated,
  } = useAppSelector((state) => state.auth);

  const { data: meData } = useGetMeQuery(undefined, { skip: !isAuthenticated });
  const { data: myOrdersRes, isLoading: loadingOrders } = useGetMyOrdersQuery(
    undefined,
    { skip: !isAuthenticated }
  );
  const { data: myAddressesRes } = useGetMyAddressesQuery(undefined, {
    skip: !isAuthenticated,
  });
  const { data: myReviewsRes } = useGetMyReviewsQuery(undefined, {
    skip: !isAuthenticated,
  });
  const { data: myWishlistRes } = useGetMyWishlistQuery(undefined, {
    skip: !isAuthenticated,
  });

  const [updateProfile] = useUpdateProfileMutation();
  const [logoutApi] = useLogoutApiMutation();
  const [logoutAllApi] = useLogoutAllDevicesMutation();
  const [deleteMyAccountApi] = useDeleteMyAccountMutation();
  const [cancelOrderApi] = useCancelMyOrderMutation();
  const [createAddressApi] = useCreateAddressMutation();
  const [updateAddressApi] = useUpdateAddressMutation();
  const [setDefaultAddressApi] = useSetDefaultAddressMutation();
  const [deleteAddressApi] = useDeleteAddressMutation();
  const [toggleWishlistApi] = useToggleWishlistMutation();

  const { data: catalogRes } = useGetProductsQuery({ limit: 100 });
  const [viewedIds, setViewedIds] = useState<number[]>([]);

  useEffect(() => {
    const syncViewed = () => setViewedIds(getRecentlyViewedIds());
    syncViewed();
    window.addEventListener("electro:viewed", syncViewed);
    return () => window.removeEventListener("electro:viewed", syncViewed);
  }, []);

  const [guestUser, setGuestUser] = useState<AccountUser>(DEFAULT_ACCOUNT_USER);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(MY_ACCOUNT_STORAGE_KEY);
      if (raw) {
        setGuestUser(JSON.parse(raw) as AccountUser);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (meData?.success && meData.data?._id) {
      dispatch(updateUser(meData.data));
    }
  }, [meData, dispatch]);

  const activeAccountUser: AccountUser = useMemo(() => {
    const liveUser = meData?.data || authUser;
    if (isAuthenticated && liveUser) {
      return {
        ...guestUser,
        fullName: liveUser.name || guestUser.fullName,
        email: liveUser.email || guestUser.email,
        phone: liveUser.phone ?? guestUser.phone,
        gender: liveUser.gender ?? guestUser.gender,
        dateOfBirth: liveUser.dateOfBirth ?? guestUser.dateOfBirth,
        avatar: liveUser.avatar || guestUser.avatar,
        memberTier: liveUser.memberTier || guestUser.memberTier,
        points: liveUser.points ?? guestUser.points,
        role: liveUser.role === "admin" ? "admin" : "customer",
      };
    }
    return guestUser;
  }, [isAuthenticated, meData, authUser, guestUser]);

  const liveOrders: AccountOrder[] | undefined = useMemo(() => {
    if (!isAuthenticated || !myOrdersRes?.data) return undefined;
    return myOrdersRes.data.map((o) => ({
      id: `#${o.orderNumber}`,
      rawId: o._id,
      date: new Date(o.createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "2-digit",
        year: "numeric",
      }),
      totalAmount: `$${o.totalAmount.toFixed(2)}`,
      paymentStatus: o.paymentStatus,
      orderStatus: o.orderStatus,
      shippingMethod: o.shippingMethod,
      products: o.items.map((it) => {
        const prodId =
          typeof it.product === "string" ? it.product : it.product?._id;
        const prodSlug =
          typeof it.product === "object" && it.product?.slug
            ? it.product.slug
            : undefined;
        return {
          productId: prodId,
          title: it.title,
          image: it.image,
          qty: it.qty,
          price: `$${it.price.toFixed(2)}`,
          numericPrice: it.price,
          href: prodSlug ? `/product/${prodSlug}` : "/shop",
        };
      }),
    })) as AccountOrder[];
  }, [isAuthenticated, myOrdersRes]);

  const liveAddresses: AccountShippingAddress[] | undefined = useMemo(() => {
    if (!isAuthenticated || !myAddressesRes?.data) return undefined;
    return myAddressesRes.data.map((a) => ({
      id: a._id,
      label: a.label,
      fullName: a.fullName,
      phone: a.phone,
      division: a.division,
      district: a.district,
      upazila: a.upazila,
      streetAddress: a.streetAddress,
      isDefault: a.isDefault,
    }));
  }, [isAuthenticated, myAddressesRes]);

  const liveReviews: AccountReviewItem[] | undefined = useMemo(() => {
    if (!isAuthenticated || !myReviewsRes?.data) return undefined;
    return myReviewsRes.data.map((r) => ({
      id: r._id,
      productTitle:
        typeof r.product === "string" || !r.product
          ? "Store Product"
          : r.product.title || "Store Product",
      productImage:
        typeof r.product === "string" || !r.product
          ? "/images/digic-deals/p1-front.jpg"
          : r.product.frontImage || "/images/digic-deals/p1-front.jpg",
      rating: r.rating,
      comment: r.comment,
      date: new Date(r.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      href:
        typeof r.product === "string" || !r.product?.slug
          ? "/shop"
          : `/product/${r.product.slug}`,
    }));
  }, [isAuthenticated, myReviewsRes]);

  const liveWishlist: AccountWishlistItem[] | undefined = useMemo(() => {
    if (!isAuthenticated || !myWishlistRes?.data?.products) return undefined;
    return myWishlistRes.data.products.map((p, idx) => {
      const eff = Number(p.effectivePrice ?? p.regularPrice ?? 0);
      return {
        id: idx + 1,
        rawId: p._id,
        title: p.title,
        category:
          typeof p.category === "string" || !p.category
            ? "Electronics"
            : p.category.name || "Electronics",
        price: `$${eff.toFixed(2)}`,
        originalPrice: p.salePrice
          ? `$${Number(p.regularPrice ?? eff).toFixed(2)}`
          : undefined,
        inStock: (p.stock ?? 0) > 0 && !p.outOfStock,
        image: p.frontImage || "/images/shop/cat-accessories.jpg",
        href: `/product/${p.slug}`,
      };
    }) as AccountWishlistItem[];
  }, [isAuthenticated, myWishlistRes]);

  const liveRecentlyViewed: RecentlyViewedItem[] = useMemo(() => {
    if (viewedIds.length === 0) return [];
    const apiCards = (catalogRes?.data || []).map(mapBackendProductToDealCard);
    const fallbackPool = [...digicDealsProducts, ...laptopProducts, ...mobileProducts];
    const pool = apiCards.length > 0 ? apiCards : fallbackPool;
    const byId = new Map(pool.map((item) => [item.id, item]));

    const resolved: RecentlyViewedItem[] = [];
    for (const id of viewedIds) {
      const found = byId.get(id) ?? fallbackPool.find((f) => f.id === id);
      if (found) {
        resolved.push({
          id: found.id ?? hashIdToNumber(found.slug || found.title),
          title: found.title,
          price: found.price,
          originalPrice: found.originalPrice,
          viewedAt: "Recently viewed",
          image: found.frontImage,
          href: found.href,
        });
      }
    }
    return resolved;
  }, [viewedIds, catalogRes]);

  const handleUpdateUser = async (nextUser: AccountUser) => {
    setGuestUser(nextUser);
    try {
      localStorage.setItem(MY_ACCOUNT_STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // ignore storage errors
    }

    if (isAuthenticated) {
      const res = await updateProfile({
        name: nextUser.fullName,
        phone: nextUser.phone,
        gender: nextUser.gender,
        dateOfBirth: nextUser.dateOfBirth,
        avatar: nextUser.avatar.startsWith("http")
          ? nextUser.avatar
          : undefined,
      }).unwrap();

      if (res.success && res.data) {
        dispatch(updateUser(res.data));
      }
    }
  };

  const handleLogout = async () => {
    try {
      if (isAuthenticated) {
        await logoutApi().unwrap();
      }
    } catch {
      // Clear local auth session
    } finally {
      dispatch(logOut());
      try {
        localStorage.removeItem(MY_ACCOUNT_STORAGE_KEY);
      } catch {
        // ignore
      }
      router.push("/login");
    }
  };

  const handleLogoutAllDevices = async () => {
    try {
      if (isAuthenticated) {
        await logoutAllApi().unwrap();
      }
    } catch {
      // Clear local auth session
    } finally {
      dispatch(logOut());
      router.push("/login");
    }
  };

  const handleDeleteAccount = async () => {
    try {
      if (isAuthenticated) {
        await deleteMyAccountApi().unwrap();
      }
    } catch {
      // Clear local session
    } finally {
      dispatch(logOut());
      router.push("/");
    }
  };

  if (!authHydrated || (isAuthenticated && loadingOrders && !myOrdersRes)) {
    return <MyAccountSkeleton />;
  }

  return (
    <section className="pb-20 font-poppins text-[13px] text-[#636363]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <MyAccountDashboard
          user={activeAccountUser}
          externalOrders={liveOrders}
          externalAddresses={liveAddresses}
          externalReviews={liveReviews}
          externalWishlist={liveWishlist}
          externalRecentlyViewed={liveRecentlyViewed}
          onCancelExternalOrder={
            isAuthenticated
              ? async (rawOrderId: string) => {
                  await cancelOrderApi(rawOrderId);
                }
              : undefined
          }
          onReorderExternalOrder={async (order) => {
            for (const item of order.products) {
              await addProductToCart(
                {
                  id: item.title.length,
                  backendId: item.productId,
                  title: item.title,
                  price: item.price,
                  numericPrice: item.numericPrice ?? parseMoney(item.price),
                  frontImage: item.image,
                  href: item.href,
                },
                { quantity: item.qty }
              );
            }
            router.push("/cart");
          }}
          onSyncAddresses={
            isAuthenticated
              ? async (nextList, added, removedId, edited, defaultChangedId) => {
                  if (added) {
                    await createAddressApi({
                      label: added.label,
                      fullName: added.fullName,
                      phone: added.phone,
                      division: added.division,
                      district: added.district,
                      upazila: added.upazila,
                      streetAddress: added.streetAddress,
                      isDefault: added.isDefault,
                    });
                  } else if (removedId) {
                    await deleteAddressApi(removedId);
                  } else if (edited) {
                    await updateAddressApi({
                      id: edited.id,
                      body: {
                        label: edited.label,
                        fullName: edited.fullName,
                        phone: edited.phone,
                        division: edited.division,
                        district: edited.district,
                        upazila: edited.upazila,
                        streetAddress: edited.streetAddress,
                        isDefault: edited.isDefault,
                      },
                    });
                  } else if (defaultChangedId) {
                    await setDefaultAddressApi(defaultChangedId);
                  }
                  void nextList;
                }
              : undefined
          }
          onToggleExternalWishlist={
            isAuthenticated
              ? async (rawProductId: string) => {
                  await toggleWishlistApi(rawProductId);
                }
              : undefined
          }
          onUpdateUser={handleUpdateUser}
          onLogout={handleLogout}
          onLogoutAllDevices={handleLogoutAllDevices}
          onDeleteAccount={handleDeleteAccount}
        />
      </div>
    </section>
  );
}
