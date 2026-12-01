export function calculateRtpModel(stake, rounds, rtp) {
  if (!Number.isFinite(stake) || stake <= 0 || stake > 1000000 ||
      !Number.isInteger(rounds) || rounds < 1 || rounds > 1000000 ||
      !Number.isFinite(rtp) || rtp <= 0 || rtp > 100) {
    throw new Error('Use a positive stake, 1–1,000,000 rounds and an RTP above 0% and no more than 100%.');
  }
  const turnover = stake * rounds;
  return { turnover, expectedReturn: turnover * rtp / 100, expectedLoss: turnover * (1 - rtp / 100), houseEdge: 100 - rtp };
}
