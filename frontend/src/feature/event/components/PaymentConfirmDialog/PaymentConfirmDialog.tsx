"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { Typography } from "@/components/Typography";
import type { EventFormData } from "../../schemas/eventSchema";
import type { LegacyReactFC } from "@/types/react";
import styles from "./style.module.scss";

interface PaymentItem {
  name: string;
  price: number;
  description: string;
}

interface PaymentConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  eventData: EventFormData;
  isLoading?: boolean;
}

export const PaymentConfirmDialog: LegacyReactFC<PaymentConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  eventData,
  isLoading = false,
}) => {
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  // 課金対象の機能を計算
  const paymentItems: PaymentItem[] = [];

  if (eventData.slug) {
    paymentItems.push({
      name: "カスタムURL",
      price: 100,
      description: "独自のURLでイベントページを公開",
    });
  }

  if (eventData.isPrivate) {
    paymentItems.push({
      name: "プライベート公開",
      price: 100,
      description: "招待された人のみがアクセス可能",
    });
  }

  if (eventData.hideAds) {
    paymentItems.push({
      name: "広告非表示",
      price: 300,
      description: "イベントページから広告を非表示",
    });
  }

  const totalAmount = paymentItems.reduce((sum, item) => sum + item.price, 0);
  const tax = Math.floor(totalAmount * 0.1);
  const finalAmount = totalAmount + tax;

  const handleConfirm = async () => {
    setIsProcessing(true);
    try {
      await onConfirm();
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.dialog}>
        <div className={styles.header}>
          <Typography tag="h2" size="lg" fontWeight="bold">
            決済内容の確認
          </Typography>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            disabled={isProcessing || isLoading}
          >
            ×
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.eventInfo}>
            <Typography
              tag="h3"
              size="md"
              fontWeight="bold"
              className={styles.eventName}
            >
              {eventData.eventName}
            </Typography>
            <Typography tag="p" size="sm" className={styles.eventDetails}>
              {eventData.venue} • {eventData.organizer}
            </Typography>
          </div>

          {paymentItems.length > 0 ? (
            <>
              <div className={styles.paymentItems}>
                <Typography
                  tag="h4"
                  size="md"
                  fontWeight="bold"
                  className={styles.sectionTitle}
                >
                  プレミアム機能
                </Typography>
                {paymentItems.map((item, index) => (
                  <div key={index} className={styles.paymentItem}>
                    <div className={styles.itemInfo}>
                      <Typography tag="span" size="sm" fontWeight="bold">
                        {item.name}
                      </Typography>
                      <Typography
                        tag="span"
                        size="xs"
                        className={styles.itemDescription}
                      >
                        {item.description}
                      </Typography>
                    </div>
                    <Typography tag="span" size="sm" fontWeight="bold">
                      ¥{item.price.toLocaleString()}
                    </Typography>
                  </div>
                ))}
              </div>

              <div className={styles.summary}>
                <div className={styles.summaryRow}>
                  <Typography tag="span" size="sm">
                    小計
                  </Typography>
                  <Typography tag="span" size="sm">
                    ¥{totalAmount.toLocaleString()}
                  </Typography>
                </div>
                <div className={styles.summaryRow}>
                  <Typography tag="span" size="sm">
                    消費税（10%）
                  </Typography>
                  <Typography tag="span" size="sm">
                    ¥{tax.toLocaleString()}
                  </Typography>
                </div>
                <div className={`${styles.summaryRow} ${styles.total}`}>
                  <Typography tag="span" size="md" fontWeight="bold">
                    合計
                  </Typography>
                  <Typography tag="span" size="md" fontWeight="bold">
                    ¥{finalAmount.toLocaleString()}
                  </Typography>
                </div>
              </div>

              <div className={styles.paymentMethod}>
                <Typography
                  tag="h4"
                  size="md"
                  fontWeight="bold"
                  className={styles.sectionTitle}
                >
                  決済方法
                </Typography>
                <div className={styles.stripeInfo}>
                  <div className={styles.stripeIcon}>
                    <Typography tag="span" size="sm">
                      💳
                    </Typography>
                  </div>
                  <div>
                    <Typography tag="span" size="sm" fontWeight="bold">
                      Stripe決済
                    </Typography>
                    <Typography
                      tag="p"
                      size="xs"
                      className={styles.paymentDescription}
                    >
                      クレジットカード・デビットカードでお支払いいただけます
                    </Typography>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className={styles.freeEvent}>
              <Typography tag="p" size="md" className={styles.freeMessage}>
                このイベントは無料で作成できます
              </Typography>
            </div>
          )}
        </div>

        <div className={styles.actions}>
          <Button
            type="button"
            color="gray100"
            size="md"
            onClick={onClose}
            disabled={isProcessing || isLoading}
          >
            <Typography size="sm">キャンセル</Typography>
          </Button>
          <Button
            type="button"
            size="md"
            onClick={handleConfirm}
            disabled={isProcessing || isLoading}
            skeleton={isProcessing || isLoading}
          >
            <Typography color="white100" size="sm">
              {paymentItems.length > 0
                ? isProcessing || isLoading
                  ? "決済処理中..."
                  : `¥${finalAmount.toLocaleString()}で決済する`
                : isLoading
                  ? "作成中..."
                  : "イベントを作成"}
            </Typography>
          </Button>
        </div>
      </div>
    </div>
  );
};
