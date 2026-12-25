"use client";

import { AlertDialog, Button } from "@heroui/react";
import { cancelAdoptionRequest } from "@/lib/actions";

const CancelRequest = ({ request }) => {
  const { petName, _id } = request;

  const handleCancel = async () => {
    try {
      const result = await cancelAdoptionRequest(_id);

      if (result.deletedCount > 0) {
        window.location.reload();
      }
    } catch (error) {
      console.error("Failed to cancel request:", error);
    }
  };

  return (
    <AlertDialog>
      <Button size="sm" color="danger" variant="danger" radius="sm">
        Cancel
      </Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>
                Cancel request permanently?
              </AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently cancel the request for{" "}
                <strong>{petName}</strong> and all of its data. This action
                cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="danger">
                Cancel
              </Button>
              <Button color="danger" onPress={handleCancel}>
                Confirm
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
};

export default CancelRequest;