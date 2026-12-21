Budget a video batch from a CSV
===============================

Shot Notes reads a list of video takes and estimates how many credits you
still need. The Python and Rust tools run locally. Both use the
`Muse Video <https://muse-video.ai/>`_ 2.0 rate of four credits per second
with sound. Check the current rate before scheduling a batch.

Try a three-take plan
---------------------

Suppose the opening shot is finished. You still need a ten-second product
demo and a five-second vertical cutaway. Save these rows as **shots.csv**
in UTF-8, including the header.

.. code-block:: text

   clip_id,status,aspect_ratio,requested_duration_s
   opening,done,16:9,5
   demo,planned,16:9,10
   cutaway,planned,9:16,5

The opening stays in the log for reference. Only the demo and cutaway
count toward the remaining budget. Together they need 15 seconds, or
**60 credits**. A second attempt at the cutaway adds another 20 credits.
Give the new attempt its own ID, such as ``cutaway-02``.

You can also export the four columns from the
`browser calculator <https://musevideoai.github.io/muse-video-shot-notes/>`_
or start with the
`full shot log <https://github.com/musevideoai/muse-video-shot-notes/blob/main/shot-log.csv>`_.
The full template has two planned five-second shots, so its total is 40 credits.

Run the Python tool
-------------------

In a Python 3.10 or later virtual environment, open the directory containing
``shots.csv`` and run:

.. code-block:: console

   $ python -m pip install muse-video-shot-notes==0.1.0
   $ python -m muse_video_shot_notes shots.csv
   demo  16:9  10s  40 credits
   cutaway  9:16  5s  20 credits
   Planned: 2 | Skipped: 1
   Estimated: 15s at 4 credits/s = 60 credits

The first two lines of the report identify the takes that contribute to
the estimate. If you expected a higher total, inspect the skipped count
and check the spelling of each status.

Run the Rust tool
-----------------

With Cargo installed, use the following commands. If both tools are on
your machine, the Python module invocation above avoids a name collision
with the Rust executable.

.. code-block:: console

   $ cargo install muse-video-shot-notes --version 0.1.0 --locked
   $ muse-video-shot-notes shots.csv
   Planned: 2 | Skipped: 1
   Estimated: 15s = 60 credits

The Rust command also accepts standard input. For example, in a POSIX shell
run ``muse-video-shot-notes - < shots.csv``. To process an existing stream in
Rust, pass it to the
`estimate function <https://docs.rs/muse-video-shot-notes/latest/muse_video_shot_notes/fn.estimate.html>`_.

CSV column reference
--------------------

Columns may appear in any order. Keep the header names exactly as shown.
Extra columns such as camera notes and observed duration are ignored.

``clip_id``
   A unique, nonempty identifier for each attempt. A completed take and
   its planned revision need separate IDs.

``status``
   Only ``planned`` counts, regardless of case. Other nonempty values,
   including ``done`` and ``discarded``, are skipped.

``aspect_ratio``
   Planned takes accept ``16:9``, ``9:16``, ``1:1``, ``4:3``, ``3:4`` or ``21:9``.
   Set this column to plain text before editing in a spreadsheet so the
   application preserves the ratio instead of converting it to a time.

``requested_duration_s``
   Enter a whole number from 4 through 30 for each planned take. Use
   ``5`` for five seconds. A unit suffix such as ``5s`` fails validation.

Troubleshoot a rejected log
---------------------------

**Duplicate ID.** Copy the cutaway row and run the tool again. Both tools
report ``Duplicate clip_id: cutaway`` and exit without a total. Rename
the copy to ``cutaway-02`` and rerun. The corrected log has three planned
takes, one skipped take and an 80-credit total.

**Wrong field count.** If a note contains a comma, quote the entire field
and add its column to the header. For example:

.. code-block:: text

   clip_id,status,aspect_ratio,requested_duration_s,notes
   demo,planned,16:9,10,"Lock camera, hold the last frame"

**A finished take still costs credits.** The estimator uses the status
column. Recording an observed duration or adding an approval note leaves
the row in the budget until you change its status.
