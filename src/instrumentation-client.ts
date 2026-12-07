import { z } from 'zod';

// Avoids zod's eval probe, which a nonce CSP reports as a violation.
z.config({ jitless: true });
