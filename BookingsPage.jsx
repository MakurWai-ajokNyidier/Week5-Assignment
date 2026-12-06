import React, { useEffect, useState } from 'react';

import {
  getBookings,
  updateBookingStatus
} from '../../services/bookingService';

const BookingsPage = () => {

  const [bookings, setBookings] = useState([]);

  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {

    try {

      const data = await getBookings();

      setBookings(data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchBookings();

  }, []);

  const updateStatus = async (id, status) => {

    try {

      await updateBookingStatus(id, status);

      await fetchBookings();

    } catch (error) {

      alert(
        error.response?.data?.message ||
        'Unable to update booking'
      );

    }

  };

  if (loading) {
    return <p>Loading bookings...</p>;
  }

  return (

    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Library Space Bookings
      </h1>

      <div className="overflow-x-auto">

        <table className="w-full border">

          <thead className="bg-gray-100">

            <tr>
              <th className="p-3">User</th>
              <th className="p-3">Space</th>
              <th className="p-3">Start Time</th>
              <th className="p-3">End Time</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>

          </thead>

          <tbody>

            {bookings.map(booking => (

              <tr key={booking.id} className="border-t">

                <td className="p-3">
                  {booking.user.email}
                </td>

                <td className="p-3">
                  {booking.space.name}
                </td>

                <td className="p-3">
                  {new Date(
                    booking.startTime
                  ).toLocaleString()}
                </td>

                <td className="p-3">
                  {new Date(
                    booking.endTime
                  ).toLocaleString()}
                </td>

                <td className="p-3">
                  {booking.status}
                </td>

                <td className="p-3">

                  {booking.status === 'PENDING' && (

                    <button
                      onClick={() =>
                        updateStatus(
                          booking.id,
                          'CONFIRMED'
                        )
                      }
                      className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Confirm
                    </button>

                  )}

                  {booking.status !== 'CANCELLED' && (

                    <button
                      onClick={() =>
                        updateStatus(
                          booking.id,
                          'CANCELLED'
                        )
                      }
                      className="bg-red-600 text-white px-3 py-1 ml-2 rounded"
                    >
                      Cancel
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

export default BookingsPage;