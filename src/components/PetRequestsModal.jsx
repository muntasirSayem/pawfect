"use client";

import { useState } from "react";
import { Modal, Button, Chip } from "@heroui/react";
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

  const handleApprove = async (id) => {
    await updateAdoptionRequestStatus(id, "Approved");

    const result = await getAdoptionRequestsByPetId(myPet._id);
    setRequests(result);
  };

  const handleReject = async (id) => {
    await updateAdoptionRequestStatus(id, "Rejected");

    const result = await getAdoptionRequestsByPetId(myPet._id);
    setRequests(result);
  };

  const isAlreadyApproved = requests.some(
    (request) => request.status === "Approved",
  );

  return (
    <Modal>
      <Button size="sm" radius="sm" variant="secondary" onPress={handleOpen}>
        Requests
      </Button>

      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="bg-white dark:bg-gray-900">
            <Modal.Header>
              <Modal.Heading className="text-[#29483C] dark:text-white">
                Adoption Requests - {myPet.petName}
              </Modal.Heading>
            </Modal.Header>

            <Modal.Body>
              {requests.length === 0 ? (
                <p className="py-4 text-center text-sm text-default-500">
                  No adoption requests found.
                </p>
              ) : (
                <div className="flex flex-col gap-3">
                  {requests.map((request) => (
                    <div
                      key={request._id}
                      className="rounded-xl border border-[#29483C]/15 dark:border-gray-700 bg-white dark:bg-gray-800 p-4"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="w-full">
                          <h3 className="font-semibold text-[#29483C] dark:text-white">
                            {request.name}
                          </h3>

                          <p className="mt-1 text-sm text-default-500">
                            {request.email}
                          </p>

                          <p className="mt-1 text-sm text-default-600">
                            <span className="font-medium">Pickup Date:</span>{" "}
                            {request.pickupDate}
                          </p>
                          {request.message ? (
                            <p className="mt-1 text-sm p-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                              {request.message}
                            </p>
                          ) : null}
                        </div>

                        <div>
                          {request.status === "Approved" ? (
                            <Chip color="success" variant="flat" size="sm">
                              Approved
                            </Chip>
                          ) : request.status === "Rejected" ? (
                            <Chip color="danger" variant="flat" size="sm">
                              Rejected
                            </Chip>
                          ) : (
                            <Chip color="warning" variant="flat" size="sm">
                              Pending
                            </Chip>
                          )}
                        </div>
                      </div>

                      {(!request.status || request.status === "Pending") &&
                        !isAlreadyApproved && (
                          <div className="mt-4 flex gap-2 border-t border-default-100 dark:border-gray-700 pt-3">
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
                        )}
                    </div>
                  ))}
                </div>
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
