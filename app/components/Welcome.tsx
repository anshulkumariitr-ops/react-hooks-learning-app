
type WelcomeProps = {
  name: string;
  course: string;
};

export default function Welcome({ name, course }: WelcomeProps) {
  return (
    <div>
      <h2>Welcome, {name}!</h2>
      <p>Your current course is {course}.</p>
    </div>
  );
}
