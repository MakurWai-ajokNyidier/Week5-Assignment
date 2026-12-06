import BorrowRequestsPage from './pages/admin/BorrowRequestsPage';

import BookingsPage from './pages/admin/BookingsPage';

<>
  <Route
    path="/admin/borrow-requests"
    element={<BorrowRequestsPage />}
  />

  <Route
    path="/admin/bookings"
    element={<BookingsPage />}
  />
</>
