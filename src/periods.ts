import { lastChancePeriod, lastChanceWithExtensionPeriod } from './lib/period';

export const december23 = lastChancePeriod(
  Date.UTC(2026, 11, 23, 8), // 2026-12-23T03:00 (08:00 UTC)
  Date.UTC(2027, 0, 8, 8), // 2027-01-08T03:00 (08:00 UTC)
  Date.UTC(2027, 0, 9, 8), // 2027-01-09T03:00 (08:00 UTC)
);

export const december09 = lastChancePeriod(
  Date.UTC(2026, 11, 9, 8), // 2026-12-09T03:00 (08:00 UTC)
  Date.UTC(2026, 11, 18, 8), // 2026-12-18T03:00 (08:00 UTC)
  Date.UTC(2026, 11, 19, 8), // 2026-12-19T03:00 (08:00 UTC)
);

export const november28 = lastChancePeriod(
  Date.UTC(2026, 10, 28, 8), // 2026-11-28T03:00 (08:00 UTC)
  Date.UTC(2026, 11, 4, 8), // 2026-12-04T03:00 (08:00 UTC)
  Date.UTC(2026, 11, 5, 8), // 2026-12-05T03:00 (08:00 UTC)
);

export const november16 = lastChancePeriod(
  Date.UTC(2026, 10, 16, 8), // 2026-11-16T03:00 (08:00 UTC)
  Date.UTC(2026, 10, 27, 8), // 2026-11-27T03:00 (08:00 UTC)
  Date.UTC(2026, 10, 28, 8), // 2026-11-28T03:00 (08:00 UTC)
);

export const november04 = lastChanceWithExtensionPeriod(
  Date.UTC(2026, 10, 4, 8), // 2026-11-04T03:00 (08:00 UTC)
  Date.UTC(2026, 10, 13, 8), // 2026-11-13T03:00 (08:00 UTC)
  Date.UTC(2026, 10, 14, 8), // 2026-11-14T03:00 (08:00 UTC)
  Date.UTC(2026, 10, 16, 8), // 2026-11-16T03:00 (08:00 UTC)
);

export const october21 = lastChanceWithExtensionPeriod(
  Date.UTC(2026, 9, 21, 7), // 2026-10-21T03:00 (07:00 UTC)
  Date.UTC(2026, 9, 30, 7), // 2026-10-30T03:00 (07:00 UTC)
  Date.UTC(2026, 9, 31, 7), // 2026-10-31T03:00 (07:00 UTC)
  Date.UTC(2026, 10, 2, 8), // 2026-11-02T03:00 (08:00 UTC)
);

export const october07 = lastChancePeriod(
  Date.UTC(2026, 9, 7, 7), // 2026-10-07T03:00 (07:00 UTC)
  Date.UTC(2026, 9, 16, 7), // 2026-10-16T03:00 (07:00 UTC)
  Date.UTC(2026, 9, 17, 7), // 2026-10-17T03:00 (07:00 UTC)
);

export const september23 = lastChancePeriod(
  Date.UTC(2026, 8, 23, 7), // 2026-09-23T03:00 (07:00 UTC)
  Date.UTC(2026, 9, 2, 7), // 2026-10-02T03:00 (07:00 UTC)
  Date.UTC(2026, 9, 3, 7), // 2026-10-03T03:00 (07:00 UTC)
);

export const september09 = lastChancePeriod(
  Date.UTC(2026, 8, 9, 7), // 2026-09-09T03:00 (07:00 UTC)
  Date.UTC(2026, 8, 18, 7), // 2026-09-18T03:00 (07:00 UTC)
  Date.UTC(2026, 8, 19, 7), // 2026-09-19T03:00 (07:00 UTC)
);

export const august26 = lastChancePeriod(
  Date.UTC(2026, 7, 26, 7), // 2026-08-26T03:00 (07:00 UTC)
  Date.UTC(2026, 8, 4, 7), // 2026-09-02T03:00 (07:00 UTC)
  Date.UTC(2026, 8, 5, 7), // 2026-09-03T03:00 (07:00 UTC)
);

export const august14 = lastChancePeriod(
  Date.UTC(2026, 7, 13, 7), // 2026-08-14T03:00 (07:00 UTC) // start early
  Date.UTC(2026, 7, 21, 7), // 2026-08-18T03:00 (07:00 UTC)
  Date.UTC(2026, 7, 22, 7), // 2026-08-19T03:00 (07:00 UTC)
);

export const august06 = lastChancePeriod(
  Date.UTC(2026, 7, 6, 7), // 2026-08-06T03:00 (07:00 UTC)
  Date.UTC(2026, 7, 10, 7), // 2026-08-06T03:00 (07:00 UTC)
  Date.UTC(2026, 7, 11, 7), // 2026-08-06T03:00 (07:00 UTC)
);

export const july22 = lastChancePeriod(
  Date.UTC(2026, 6, 22, 7), // 2026-07-22T03:00 (07:00 UTC)
  Date.UTC(2026, 6, 31, 7), // 2026-07-31T03:00 (07:00 UTC)
  Date.UTC(2026, 7, 1, 7), // 2026-08-01T03:00 (07:00 UTC)
);

export const july8 = lastChancePeriod(
  Date.UTC(2026, 6, 8, 7), // 2026-07-10T03:00 (07:00 UTC)
  Date.UTC(2026, 6, 17, 7), // 2026-07-17T03:00 (07:00 UTC)
  Date.UTC(2026, 6, 18, 7), // 2026-07-18T03:00 (07:00 UTC)
);
export const june27 = lastChancePeriod(
  Date.UTC(2026, 5, 27, 7), // 2026-06-24T03:00 (07:00 UTC)
  Date.UTC(2026, 6, 6, 7), // 2026-07-06T03:00 (07:00 UTC)
  Date.UTC(2026, 6, 7, 7), // 2026-07-07T03:00 (07:00 UTC)
);

export const june13 = lastChancePeriod(
  Date.UTC(2026, 5, 13, 7), // 2026-06-13T03:00 (07:00 UTC)
  Date.UTC(2026, 5, 26, 7), // 2026-06-22T03:00 (07:00 UTC)
  Date.UTC(2026, 5, 27, 7), // 2026-06-23T03:00 (07:00 UTC)
);

export const june14 = lastChancePeriod(
  Date.UTC(2026, 5, 14, 7), // 2026-06-14T03:00 (07:00 UTC)
  Date.UTC(2026, 5, 26, 7), // 2026-06-22T03:00 (07:00 UTC)
  Date.UTC(2026, 5, 27, 7), // 2026-06-23T03:00 (07:00 UTC)
);

export const june13Events = lastChancePeriod(
  Date.UTC(2026, 5, 13, 7), // 2026-06-03T03:00 (07:00 UTC)
  Date.UTC(2026, 5, 13, 7), // 2026-06-14T03:00 (07:00 UTC)
  Date.UTC(2026, 5, 14, 7), // 2026-06-14T03:00 (07:00 UTC)
);

export const june03 = lastChancePeriod(
  Date.UTC(2026, 5, 3, 7), // 2026-06-03T03:00 (07:00 UTC)
  Date.UTC(2026, 5, 12, 7), // 2026-06-12T03:00 (07:00 UTC)
  Date.UTC(2026, 5, 13, 7), // 2026-06-13T03:00 (07:00 UTC)
);

export const may16 = lastChancePeriod(
  Date.UTC(2026, 4, 16, 7), // 2026-05-16T03:00 (07:00 UTC)
  Date.UTC(2026, 5, 2, 7), // 2026-06-02T03:00 (07:00 UTC)
  Date.UTC(2026, 5, 3, 7), // 2026-06-03T03:00 (07:00 UTC)
);

export const may06 = lastChancePeriod(
  Date.UTC(2026, 4, 6, 7), // 2026-05-06T03:00 (07:00 UTC)
  Date.UTC(2026, 4, 15, 7), // 2026-05-14T03:00 (07:00 UTC)
  Date.UTC(2026, 4, 16, 7), // 2026-05-16T03:00 (07:00 UTC)
);

export const april23 = lastChancePeriod(
  Date.UTC(2026, 3, 23, 7), // 2026-04-23T03:00 (07:00 UTC)
  Date.UTC(2026, 4, 1, 7), // 2026-05-01T03:00 (07:00 UTC)
  Date.UTC(2026, 4, 2, 7), // 2026-05-02T03:00 (07:00 UTC)
);

export const april22 = lastChancePeriod(
  Date.UTC(2026, 3, 22, 7), // 2026-04-22T03:00 (07:00 UTC)
  Date.UTC(2026, 4, 1, 7), // 2026-05-01T03:00 (07:00 UTC)
  Date.UTC(2026, 4, 2, 7), // 2026-05-02T03:00 (07:00 UTC)
);

export const april9 = lastChancePeriod(
  Date.UTC(2026, 3, 9, 7), // 2026-04-09T03:00 (07:00 UTC)
  Date.UTC(2026, 3, 17, 7), // 2026-04-17T03:00 (07:00 UTC)
  Date.UTC(2026, 3, 18, 7), // 2026-04-18T03:00 (07:00 UTC)
);

export const april1 = lastChancePeriod(
  Date.UTC(2026, 3, 1, 7), // 2026-04-01T03:00 (07:00 UTC)
  Date.UTC(2026, 3, 6, 7), // 2026-04-06T03:00 (07:00 UTC)
  Date.UTC(2026, 3, 7, 7), // 2026-04-07T03:00 (07:00 UTC)
);

export const mar18extended = lastChancePeriod(
  Date.UTC(2026, 2, 28, 7), // 2026-03-28T03:00 (07:00 UTC)
  Date.UTC(2026, 2, 28, 8), // 2026-03-28T04:00 (08:00 UTC)
  Date.UTC(2026, 2, 29, 4), // 2026-03-29T00:00 (04:00 UTC)
);

export const mar18 = lastChancePeriod(
  Date.UTC(2026, 2, 18, 7), // 2026-03-18T03:00 (07:00 UTC)
  Date.UTC(2026, 2, 27, 7), // 2026-03-27T03:00 (07:00 UTC)
  Date.UTC(2026, 2, 28, 7), // 2026-03-28T03:00 (07:00 UTC)
);

export const mar04extended = lastChancePeriod(
  Date.UTC(2026, 2, 4, 8), // 2026-03-04T03:00 (08:00 UTC)
  Date.UTC(2026, 2, 17, 7), // 2026-03-17T03:00 (07:00 UTC)
  Date.UTC(2026, 2, 18, 7), // 2026-03-18T03:00 (07:00 UTC)
);

export const mar04 = lastChancePeriod(
  Date.UTC(2026, 2, 4, 8), // 2026-03-04T03:00 (08:00 UTC)
  Date.UTC(2026, 2, 13, 7), // 2026-03-13T03:00 (07:00 UTC)
  Date.UTC(2026, 2, 14, 7), // 2026-03-14T03:00 (07:00 UTC)
);

export const feb28 = lastChancePeriod(
  Date.UTC(2026, 1, 28, 8), // 2026-02-28T03:00 (08:00 UTC)
  Date.UTC(2026, 1, 28, 8), // 2026-02-28T03:00 (08:00 UTC)
  Date.UTC(2026, 2, 1, 8), // 2026-03-01T03:00 (08:00 UTC)
);

export const feb19 = lastChancePeriod(
  Date.UTC(2026, 1, 19, 8), // 2026-02-19T03:00 (08:00 UTC)
  Date.UTC(2026, 1, 27, 8), // 2026-02-27T03:00 (08:00 UTC)
  Date.UTC(2026, 1, 28, 8), // 2026-02-28T03:00 (08:00 UTC)
);

export const feb13 = lastChancePeriod(
  Date.UTC(2026, 1, 13, 8), // 2026-02-13T03:00 (08:00 UTC)
  Date.UTC(2026, 1, 16, 8), // 2026-02-16T03:00 (08:00 UTC)
  Date.UTC(2026, 1, 17, 8), // 2026-02-17T03:00 (08:00 UTC)
);

export const feb04 = lastChancePeriod(
  Date.UTC(2026, 1, 4, 8), // 2025-12-26T03:00:00-0500
  Date.UTC(2026, 1, 12, 8), // 2026-02-12T03:00:00-0500
  Date.UTC(2026, 1, 13, 8), // 2026-02-13T03:00:00-0500
);

export const jan21 = lastChancePeriod(
  Date.UTC(2026, 0, 21, 8), // 2026-01-21T03:00 (08:00 UTC)
  Date.UTC(2026, 0, 30, 8), // 2026-01-30T03:00 (08:00 UTC)
  Date.UTC(2026, 1, 4, 8), // 2026-01-31T03:00 (08:00 UTC)
);
