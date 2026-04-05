"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { useRouter } from "next/navigation";
import type { Dispatch, SetStateAction } from "react";
import { Drawer } from "vaul";

import useMediaQuery from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
// import { Dialog } from "../ui/dialog";

export default function Modal({
  children,
  className,
  dialogOnly,
  showModal,
  setShowModal,
  onClose,
  preventDefaultClose,
}: {
  children: React.ReactNode;
  className?: string;
  dialogOnly?: boolean;
  showModal?: boolean;
  setShowModal?: Dispatch<SetStateAction<boolean>>;
  onClose?: () => void;
  preventDefaultClose?: boolean;
}) {
  const router = useRouter();

  const closeModal = ({ dragged }: { dragged?: boolean } = {}) => {
    if (preventDefaultClose && !dragged) {
      return;
    }
    // fire onClose event if provided
    onClose ?? onClose();

    // if setShowModal is defined, use it to close modal
    if (setShowModal) {
      setShowModal(false);
      // else, this is intercepting route @modal
    } else {
      router.back();
    }
  };
  const { isMobile } = useMediaQuery();

  if (isMobile && !dialogOnly) {
    return (
      <Drawer.Root
        onOpenChange={(open) => {
          if (!open) {
            closeModal({ dragged: true });
          }
        }}
        open={setShowModal ? showModal : true}
      >
        <Drawer.Overlay className="fixed inset-0 z-40 bg-warm-grey-2/5 backdrop-blur" />
        <Drawer.Portal>
          <Drawer.Content
            className={cn(
              "fixed right-0 bottom-0 left-0 z-50 mt-24 rounded-t-[10px] border-warm-grey-2/20 border-t bg-warm-white dark:bg-warm-grey",
              className
            )}
          >
            <div className="sticky top-0 z-20 flex w-full items-center justify-center rounded-t-[10px] bg-inherit">
              <div className="my-3 h-1 w-12 rounded-full bg-warm-grey-2/20" />
            </div>
            {children}
          </Drawer.Content>
          <Drawer.Overlay />
        </Drawer.Portal>
      </Drawer.Root>
    );
  }
  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (!open) {
          closeModal();
        }
      }}
      open={setShowModal ? showModal : true}
    >
      <Dialog.Portal>
        <Dialog.Overlay
          className="fixed inset-0 z-40 animate-fade-in bg-warm-grey-2/5 backdrop-blur-md"
          // for detecting when there's an active opened modal
          id="modal-backdrop"
        />
        <Dialog.Content
          className={cn(
            "fixed inset-0 z-40 m-auto max-h-fit w-full max-w-lg animate-scale-in overflow-hidden rounded-2xl border border-gray-100 bg-white p-0 shadow-2xl",
            className
          )}
          onCloseAutoFocus={(e) => e.preventDefault()}
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <Dialog.Title asChild>
            <VisuallyHidden>Søk</VisuallyHidden>
          </Dialog.Title>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
