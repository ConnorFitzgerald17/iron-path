export default function ShutdownNotice() {
  return (
    <main className="notice">
      <img src="/brand/iron-path-mark.png" alt="" />
      <h1>Iron Path is shutting down</h1>
      <p className="lede">Thank you to everyone who tracked their iron journey with us.</p>
      <section>
        <p>
          Iron Path is no longer running. Sign-in, journals, showcases, and Discord achievement posts are turned off,
          and the site no longer accepts new data.
        </p>
        <p>
          <strong>Your data:</strong> all Iron Path accounts and synced game data have been permanently deleted.
        </p>
        <p>
          <strong>RuneLite plugin:</strong> Iron Path is being removed from the RuneLite Plugin Hub. You can uninstall
          it now from the Plugin Hub panel in RuneLite. Until you do, the plugin cannot sync anything.
        </p>
        <p>
          <strong>Discord:</strong> you can remove the Iron Path bot from your server. It no longer posts or responds
          to commands.
        </p>
        <p className="signoff">Good luck with the grind.</p>
      </section>
    </main>
  );
}
