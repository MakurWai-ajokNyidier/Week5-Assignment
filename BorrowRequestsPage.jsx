import React, { useEffect, useState } from 'react';

import {
  getBorrowRequests,
  updateBorrowRequest
} from '../../services/borrowRequestService';

const BorrowRequestsPage = () => {

  const [requests, setRequests] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');

  const fetchRequests = async () => {

    try {

      const data = await getBorrowRequests();

      setRequests(data);

    } catch (err) {

      setError(
        err.response?.data?.message ||
        'Unable to load borrowing requests'
      );

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchRequests();

  }, []);

  const handleStatusUpdate = async (id, status) => {

    try {

      await updateBorrowRequest(id, { status });

      await fetchRequests();

    } catch (err) {

      alert(
        err.response?.data?.message ||
        'Failed to update request'
      );

    }

  };

  if (loading) {
    return <p>Loading borrowing requests...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (

    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Borrow Requests Management
      </h1>

      <div className="overflow-x-auto">

        <table className="w-full border">

          <thead className="bg-gray-100">

            <tr>
              <th className="p-3">Patron</th>
              <th className="p-3">Book</th>
              <th className="p-3">Status</th>
              <th className="p-3">Fine</th>
              <th className="p-3">Actions</th>
            </tr>

          </thead>

          <tbody>

            {requests.map(request => (

              <tr key={request.id} className="border-t">

                <td className="p-3">
                  {request.user.email}
                </td>

                <td className="p-3">
                  {request.book.title}
                </td>

                <td className="p-3">
                  {request.status}
                </td>

                <td className="p-3">
                  {request.fineAmount}
                </td>

                <td className="p-3">

                  {request.status === 'PENDING' && (

                    <>
                      <button
                        onClick={() =>
                          handleStatusUpdate(
                            request.id,
                            'APPROVED'
                          )
                        }
                        className="bg-green-600 text-white px-3 py-1 mr-2 rounded"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          handleStatusUpdate(
                            request.id,
                            'REJECTED'
                          )
                        }
                        className="bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Reject
                      </button>
                    </>

                  )}

                  {request.status === 'APPROVED' && (

                    <button
                      onClick={() =>
                        handleStatusUpdate(
                          request.id,
                          'BORROWED'
                        )
                      }
                      className="bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Issue Book
                    </button>

                  )}

                  {request.status === 'BORROWED' && (

                    <button
                      onClick={() =>
                        handleStatusUpdate(
                          request.id,
                          'RETURNED'
                        )
                      }
                      className="bg-purple-600 text-white px-3 py-1 rounded"
                    >
                      Return Book
                    </button>

                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

};

export default BorrowRequestsPage;