/**
 * inclinePulleyPhysics.ts
 * Real-time Newtonian Physics Engine for Atwood's Machine on an Inclined Plane with Friction.
 * Strict < 150 LOC.
 */

export interface InclinePulleyState {
  m1: number; // Hanging mass (kg)
  m2: number; // Incline mass (kg)
  thetaDeg: number; // Incline angle (degrees)
  thetaRad: number; // Incline angle (radians)
  mu: number; // Coefficient of friction
  g: number; // Gravitational acceleration (m/s^2)
  N: number; // Normal force (N)
  w1: number; // Weight of hanging mass m1*g (N)
  w2Parallel: number; // Gravity component along incline m2*g*sin(theta) (N)
  w2Perp: number; // Gravity component perp to incline m2*g*cos(theta) (N)
  maxStaticFriction: number; // mu * N (N)
  frictionForce: number; // Actual friction force acting on m2 (N)
  isStatic: boolean; // Whether system is stationary due to friction
  acceleration: number; // Net acceleration of system (m/s^2)
  tension: number; // String tension (N)
  motionDirection: number; // +1 if m1 moves down, -1 if m2 slides down, 0 if static
}

export function computeInclinePulleyPhysics(
  m1Input: number,
  m2Input: number,
  thetaDegInput: number,
  muInput: number,
  gInput = 9.8
): InclinePulleyState {
  const m1 = Math.max(0.1, m1Input);
  const m2 = Math.max(0.1, m2Input);
  const thetaDeg = Math.max(0, Math.min(89.9, thetaDegInput));
  const thetaRad = (thetaDeg * Math.PI) / 180;
  const mu = Math.max(0, Math.min(1.5, muInput));
  const g = gInput;

  // Normal force & gravity components
  const N = m2 * g * Math.cos(thetaRad);
  const w1 = m1 * g;
  const w2Parallel = m2 * g * Math.sin(thetaRad);
  const w2Perp = N;
  const maxStaticFriction = mu * N;

  // Net driving force trying to move the system
  // Positive means m1 pulls m2 UP the incline; negative means m2 slides DOWN the incline
  const drivingForce = w1 - w2Parallel;

  let isStatic = false;
  let frictionForce = 0;
  let acceleration = 0;
  let tension = 0;
  let motionDirection = 0;

  if (Math.abs(drivingForce) <= maxStaticFriction) {
    // Static equilibrium: friction balances driving force exactly
    isStatic = true;
    frictionForce = Math.abs(drivingForce);
    acceleration = 0;
    tension = w1;
    motionDirection = 0;
  } else {
    // Kinetic motion
    isStatic = false;
    if (drivingForce > 0) {
      // m1 moves down, m2 moves up the incline -> friction opposes motion (down the slope)
      motionDirection = 1;
      frictionForce = maxStaticFriction;
      acceleration = (drivingForce - frictionForce) / (m1 + m2);
      tension = m1 * (g - acceleration);
    } else {
      // m2 slides down, m1 is pulled up -> friction opposes motion (up the slope)
      motionDirection = -1;
      frictionForce = maxStaticFriction;
      acceleration = (Math.abs(drivingForce) - frictionForce) / (m1 + m2);
      tension = m1 * (g + acceleration);
    }
  }

  return {
    m1,
    m2,
    thetaDeg,
    thetaRad,
    mu,
    g,
    N,
    w1,
    w2Parallel,
    w2Perp,
    maxStaticFriction,
    frictionForce,
    isStatic,
    acceleration: Math.max(0, acceleration),
    tension: Math.max(0, tension),
    motionDirection,
  };
}
