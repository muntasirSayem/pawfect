import { Suspense } from "react";
import Link from "next/link";
import { Button, Card, Chip } from "@heroui/react";
import { getAdoptionrequestsByUserId } from "@/lib/actions";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import CancelRequest from "@/components/CancelRequest";

const Requests = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const requests = await getAdoptionrequestsByUserId(session.user.id);

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#29483C] dark:text-white">
          My Requests
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Track your pet adoption requests.
        </p>
      </div>

      {requests.length === 0 ? (
        <div className="w-full rounded-2xl border border-[#29483C]/15 dark:border-gray-700 bg-white dark:bg-gray-900 p-10 text-center">
          <h2 className="text-lg font-semibold text-[#29483C] dark:text-white">
            No Adoption Requests Found
          </h2>
          <p className="text-sm text-default-500 mt-2">
            You haven't submitted any adoption requests yet.
          </p>
        </div>
      ) : (
        <div className="w-full flex flex-col gap-5">
          {requests.map((request) => (
            <Card
              key={request._id}
              className="w-full rounded-lg border border-[#29483C]/15 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-[#29483C] dark:text-white sm:w-1/5">
                  {request.petName}
                </h2>

                <div className="text-sm text-default-600 sm:w-1/5">
                  <p className="text-xs text-default-400">Request Date</p>
                  {request.requestDate || "N/A"}
                </div>

                <div className="text-sm text-default-600 sm:w-1/5">
                  <p className="text-xs text-default-400">Pickup Date</p>
                  {request.pickupDate}
                </div>

                <div className="sm:w-1/6">
                  <Chip
                    size="sm"
                    className={`${
                      request.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : request.status === "Rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {request.status}
                  </Chip>
                </div>

                <div className="flex gap-2 sm:w-1/5">
                  <Link href={`/all-pets/${request.petId}`}>
                    <Button
                      size="sm"
                      className="bg-[#29483C] dark:bg-[#ff684f] text-white"
                      radius="sm"
                    >
                      View
                    </Button>
                  </Link>
                  {request.status === "Pending" && (
                    <CancelRequest request={request} />
                  )}{" "}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

const MyRequestsPage = () => {
  return (
    <Suspense fallback={<p>Loading requests...</p>}>
      <Requests />
    </Suspense>
  );
};

export default MyRequestsPage;
