"use client";

import { useState } from "react";
import { Modal, Button } from "@heroui/react";
import {
  getAdoptionRequestsByPetId,
  updateAdoptionRequestStatus,
} from "@/lib/actions";

const PetRequestsModal = ({ myPet }) => {
  const [requests, setRequests] = useState([]);

  const handleOpen = async () => {
    const result = await getAdoptionRequestsByPetId(myPet._id);
    setRequests(result);
  };

  // Approve adoption request
  const handleApprove = async (id) => {
    await updateAdoptionRequestStatus(id, "Approved");

    const result = await getAdoptionRequestsByPetId(myPet._id);
    setRequests(result);
  };

  // Reject adoption request
  const handleReject = async (id) => {
    await updateAdoptionRequestStatus(id, "Rejected");

    const result = await getAdoptionRequestsByPetId(myPet._id);
    setRequests(result);
  };

  return (
    <Modal>
      <Button
        size="sm"
        className="bg-[#29483C] text-white"
        radius="sm"
        onPress={handleOpen}
      >
        Requests
      </Button>

      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog>
            <Modal.Header>
              <Modal.Heading>Adoption Requests - {myPet.petName}</Modal.Heading>
            </Modal.Header>

            <Modal.Body>
              {requests.length === 0 ? (
                <p>No adoption requests found.</p>
              ) : (
                requests.map((request) => (
                  <div
                    key={request._id}
                    className="rounded-lg border border-[#29483C]/15 p-3"
                  >
                    <h3 className="font-semibold text-[#29483C]">
                      {request.name}
                    </h3>

                    <p className="text-sm text-default-500">{request.email}</p>

                    <p className="mt-2 text-sm text-default-600">
                      Pickup Date: {request.pickupDate}
                    </p>

                    <div className="mt-3 flex gap-2">
                      <Button
                        size="sm"
                        color="success"
                        onPress={() => handleApprove(request._id)}
                      >
                        Approve
                      </Button>

                      <Button
                        size="sm"
                        color="danger"
                        variant="danger"
                        onPress={() => handleReject(request._id)}
                      >
                        Reject
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </Modal.Body>

            <Modal.Footer>
              <Button slot="close" variant="bordered">
                Close
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default PetRequestsModal;
